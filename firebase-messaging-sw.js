
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDxay6ULIMVsmh5_pgTbnXeaqaKbeWRjjA",
  authDomain: "sheti-pani-management.firebaseapp.com",
  projectId: "sheti-pani-management",
  storageBucket: "sheti-pani-management.firebasestorage.app",
  messagingSenderId: "675136829602",
  appId: "1:675136829602:web:7c46eee06114d77067bffb"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "शेती पाणी नियोजन";
  const options = {
    body: payload.notification?.body || "नवीन सूचना आली आहे.",
    icon: "/favicon.ico"
  };

  self.registration.showNotification(title, options);
});
