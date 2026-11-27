import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
const firebaseConfig = {
  apiKey: "AIzaSyDbBy_XV9GI1oPEfSgOdDILJXemUJzP0GA",
  authDomain: "elevate-digital-b83f8.firebaseapp.com",
  projectId: "elevate-digital-b83f8",
  storageBucket: "elevate-digital-b83f8.firebasestorage.app",
  messagingSenderId: "1030292890914",
  appId: "1:1030292890914:web:d8714939dbc391fcdbb17b"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
