import { initializeApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";

// Configuration from user-provided screenshot
const firebaseConfig = {
  apiKey: "AIzaSyBqUhyXrbY4bxngXBp_NNdrSaoTtNBTv0",
  authDomain: "ancient-edition-470704-r0.firebaseapp.com",
  projectId: "ancient-edition-470704-r0",
  storageBucket: "ancient-edition-470704-r0.firebasestorage.app",
  messagingSenderId: "479214668098",
  appId: "1:479214668098:web:f700964eee9098db3ce0db",
  measurementId: "G-NW9GJD5MYK"
};

// This constant is used by UI components to check if Firebase is configured.
// It is now always true since the config has been provided.
export const isFirebaseConfigured = true;

// Initialize Firebase
const app: FirebaseApp = initializeApp(firebaseConfig);
const auth: Auth = getAuth(app);

export { app, auth };
