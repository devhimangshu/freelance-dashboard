
import firebase from 'firebase/compat/app';
import 'firebase/compat/database';
import 'firebase/compat/auth';

const firebaseConfig = {
  apiKey: "AIzaSyA6qhaOtQIEdlQ0Hb5A_fAvwpD6-MDJ_vM",
  authDomain: "sales-machine-29f40.firebaseapp.com",
  databaseURL: "https://sales-machine-29f40-default-rtdb.firebaseio.com",
  projectId: "sales-machine-29f40",
  storageBucket: "sales-machine-29f40.firebasestorage.app",
  messagingSenderId: "521782706418",
  appId: "1:521782706418:web:facab8ece9837e4da4106b",
  measurementId: "G-BFJ3GGSFHZ"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export const db = firebase.database();
export const auth = firebase.auth();
export default firebase;
