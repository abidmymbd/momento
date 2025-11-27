// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCzC4mVJu6FlavoyRJbIcxDo8MxMd6D3Fw",
    authDomain: "momento-17288.firebaseapp.com",
    projectId: "momento-17288",
    storageBucket: "momento-17288.firebasestorage.app",
    messagingSenderId: "329641870342",
    appId: "1:329641870342:web:64073e081721328eb4ef87"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider()