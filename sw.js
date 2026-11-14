importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({"apiKey": "AIzaSyAU4qVEmJ-b2wJ4sZRmK66YY4Spofi3xDw", "authDomain": "sigunara-gastos.firebaseapp.com", "projectId": "sigunara-gastos", "storageBucket": "sigunara-gastos.firebasestorage.app", "messagingSenderId": "790377688311", "appId": "1:790377688311:web:a70e28249afac04f61f7f2", "measurementId": "G-VKCJJ2CBRX"});
firebase.messaging();
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
