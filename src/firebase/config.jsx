import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyDggulVfJD79BkBRuJCj8pBcwMrLgti2gw",
  authDomain: "reactlearning-6179a.firebaseapp.com",
  projectId: "reactlearning-6179a",
  storageBucket: "reactlearning-6179a.firebasestorage.app",
  messagingSenderId: "100378035524",
  appId: "1:100378035524:web:0cbd808f7729e04eaf0311",
  measurementId: "G-Y0R6KV2YJN",
  databaseURL : "https://reactlearning-6179a-default-rtdb.firebaseio.com/"
};

const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);

export default app;