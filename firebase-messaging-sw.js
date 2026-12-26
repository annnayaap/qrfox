importScripts("https://www.gstatic.com/firebasejs/9.1.3/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.1.3/firebase-messaging-compat.js");

firebase.initializeApp({
    apiKey: "AIzaSyA4Wt8_W6LpaniFasHJxGQV2Pne_hAXgtA",
    authDomain: "qr-fox.firebaseapp.com",
    databaseURL: "https://qr-fox-default-rtdb.firebaseio.com",
    projectId: "qr-fox",
    storageBucket: "qr-fox.appspot.com",
    messagingSenderId: "627272541415",
    appId: "1:627272541415:web:9ecb3f9aa24de82d1dae42",
    measurementId: "G-BJJ4P04ND7"
});
const messaging = firebase.messaging();