if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .catch((err) => console.error('SW registration failed:', err));
  });
}

let deferredPrompt = null;
const installBtn = document.getElementById('installAppBtn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (installBtn) installBtn.hidden = false;
});

if (installBtn) {
  installBtn.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      installBtn.hidden = true;
    }
    deferredPrompt = null;
  });
}

window.addEventListener('appinstalled', () => {
  deferredPrompt = null;
  if (installBtn) installBtn.hidden = true;
});

/* ==================== BACKGROUND WEB PUSH HELPER ==================== */
(function () {
  function getVapidPublicKey() {
    var cfg = window.APP_CONFIG || {};
    return cfg.VAPID_PUBLIC_KEY || 'BKbmmcLTKd95v6f_BU0adtT7KtvFw3yb9CHHj6M3zjPH3KVue2eXFC7FUhH_YpI4_L1rSA9DAEIad1ikEwpMU9I';
  }

  function urlBase64ToUint8Array(base64String) {
    var padding = '='.repeat((4 - (base64String.length % 4)) % 4);
    var base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
    var rawData = window.atob(base64);
    var outputArray = new Uint8Array(rawData.length);
    for (var i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  }

  async function saveSubscription(sb, userId, sub) {
    if (!sb || !userId || !sub) return false;
    var json = sub.toJSON ? sub.toJSON() : sub;
    if (!json || !json.endpoint) return false;
    try {
      await sb.from('push_subscriptions').upsert(
        {
          user_id: userId,
          endpoint: json.endpoint,
          p256dh: (json.keys && json.keys.p256dh) || '',
          auth: (json.keys && json.keys.auth) || '',
          updated_at: new Date().toISOString()
        },
        { onConflict: 'endpoint' }
      );
      return true;
    } catch (e) {
      return false;
    }
  }

  async function ensurePushSubscribed(sb, userId, askPermission) {
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
      return null;
    }
    var vapidKey = getVapidPublicKey();
    if (!vapidKey || vapidKey.indexOf('REPLACE_WITH') === 0) return null;

    var perm = Notification.permission;
    if (perm === 'default' && askPermission) {
      perm = await Notification.requestPermission();
    }
    if (perm !== 'granted') return null;

    try {
      var reg = await navigator.serviceWorker.ready;
      var sub = await reg.pushManager.getSubscription();
      if (!sub) {
        sub = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(vapidKey)
        });
      }
      await saveSubscription(sb, userId, sub);
      return sub;
    } catch (e) {
      console.warn('Push subscription error:', e);
      return null;
    }
  }

  async function scheduleNotification(sb, userId, opts) {
    if (!sb || !userId || !opts || !opts.refKey || !opts.fireAt) return false;
    try {
      await sb.from('scheduled_notifications').upsert(
        {
          user_id: userId,
          ref_key: String(opts.refKey),
          kind: opts.kind || 'reminder',
          title: String(opts.title || 'KHATAT'),
          body: String(opts.body || ''),
          url: String(opts.url || '/pages/dashboard.html'),
          fire_at: new Date(opts.fireAt).toISOString(),
          sent: false
        },
        { onConflict: 'user_id,ref_key' }
      );
      return true;
    } catch (e) {
      return false;
    }
  }

  async function cancelNotification(sb, userId, refKey) {
    if (!sb || !userId || !refKey) return false;
    try {
      await sb
        .from('scheduled_notifications')
        .delete()
        .eq('user_id', userId)
        .eq('ref_key', String(refKey))
        .eq('sent', false);
      return true;
    } catch (e) {
      return false;
    }
  }

  window.KhatatPush = {
    subscribe: function (sb, userId) {
      return ensurePushSubscribed(sb, userId, true);
    },
    syncSubscription: function (sb, userId) {
      return ensurePushSubscribed(sb, userId, false);
    },
    scheduleNotification: scheduleNotification,
    cancelNotification: cancelNotification
  };
})();
