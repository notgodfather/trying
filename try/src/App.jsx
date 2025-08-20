import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, signInAnonymously, signInWithCustomToken } from 'firebase/auth';

import LoginPage from './pages/LoginPage.jsx';

const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;


const firebaseConfig = {
  apiKey: "AIzaSyCSMQW-tkgrAGqqLFwIO1-yaO-IY0gg3qw",
  authDomain: "grabngotry.firebaseapp.com",
  projectId: "grabngotry",
  storageBucket: "grabngotry.firebasestorage.app",
  messagingSenderId: "36856921859",
  appId: "1:36856921859:web:7bfc21b44bba7b4c5a3336"
};

const App = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [authInstance, setAuthInstance] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        let firebaseApp;
        let auth;

        try {
            firebaseApp = initializeApp(firebaseConfig);
            auth = getAuth(firebaseApp);
            setAuthInstance(auth);

            const signInOnLoad = async () => {
                try {
                    if (initialAuthToken) {
                        await signInWithCustomToken(auth, initialAuthToken);
                    } else {
                        await signInAnonymously(auth);
                    }
                    console.log("Firebase initialized and initial sign-in attempt completed.");
                } catch (e) {
                    console.error("Error during initial Firebase sign-in:", e);
                    setError("Failed to initialize authentication.");
                }
            };
            signInOnLoad();

            const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
                setUser(currentUser);
                setLoading(false);
            });

            return () => unsubscribe();

        } catch (e) {
            console.error("Error initializing Firebase:", e);
            setError("Failed to initialize Firebase. Check your configuration.");
            setLoading(false);
        }
    }, []);

    const handleGoogleSignIn = async () => {
        if (!authInstance) {
            setError("Authentication service not ready.");
            return;
        }
        setError(null);
        setLoading(true);

        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(authInstance, provider);
            console.log("Signed in with Google successfully!");
        } catch (authError) {
            if (authError.code === 'auth/popup-closed-by-user') {
                setError("Google sign-in was cancelled.");
            } else {
                console.error("Error signing in with Google:", authError);
                setError(`Sign-in failed: ${authError.message}`);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleSignOut = async () => {
        if (!authInstance) {
            setError("Authentication service not ready.");
            return;
        }
        setError(null);
        setLoading(true);

        try {
            await signOut(authInstance);
            console.log("User signed out successfully!");
        } catch (signoutError) {
            console.error("Error signing out:", signoutError);
            setError(`Sign-out failed: ${signoutError.message}`);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div>
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <div>
            {user ? (
                <div>
                    <h1>Welcome, {user.displayName || user.email || 'User'}!</h1>
                    <p>Your User ID: {user.uid}</p>
                    <button onClick={handleSignOut}>Sign Out</button>
                </div>
            ) : (
                <LoginPage
                    onGoogleSignIn={handleGoogleSignIn}
                    isLoading={loading}
                    authError={error}
                />
            )}
        </div>
    );
};

export default App;