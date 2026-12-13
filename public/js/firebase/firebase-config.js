// Firebase WEB configuration.
// These values identify your project; they are NOT secrets (security comes from
// Auth + Firestore rules + Cloud Functions). Copy them from:
//   Firebase Console → Project settings → General → Your apps → Web app → SDK setup and configuration
//
// NEVER put a service-account key or any Admin SDK credential in this folder.

export const firebaseConfig = {
  apiKey: "AIzaSyBuQUsxk78G9g-VCTuY7-6uXvoG2rGI9X4",
  authDomain: "smart-attendance-system-6ab98.firebaseapp.com",
  projectId: "smart-attendance-system-6ab98",
  storageBucket: "smart-attendance-system-6ab98.firebasestorage.app",
  messagingSenderId: "269922536462",
  appId: "1:269922536462:web:a38a194157d3e0503ac05f",
  measurementId: "G-05Q6Z0SVSW",
};

// Region the Cloud Functions are deployed to (must match functions/index.js).
export const FUNCTIONS_REGION = "asia-south1";

// Set true to talk to the local Firebase Emulator Suite (firebase emulators:start).
export const USE_EMULATORS = false;