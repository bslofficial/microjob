import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

export const BOT_USERNAME = "MicroJobBD24_bot";
export const BOT_URL = `https://t.me/${BOT_USERNAME}`;
export const ADMIN_EMAIL = "mddulalhosen0@gmail.com";

// ৬ লেভেল রেফারেল কমিশনের হার (লেভেল ১ থেকে ৬)
export const REFERRAL_RATES = [0.05, 0.03, 0.02, 0.01, 0.005, 0.005];

const firebaseConfig = {
    apiKey: "AIzaSyANRqR887AfhoW4GxInZHH9J3YYWCfnjs0",
    authDomain: "microjobs-b9d90.firebaseapp.com",
    projectId: "microjobs-b9d90",
    storageBucket: "microjobs-b9d90.firebasestorage.app",
    messagingSenderId: "1006928193385",
    appId: "1:1006928193385:web:d4b5cc1911abda6ff53ff8"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
