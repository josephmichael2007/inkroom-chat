import React from "react";
import { auth, provider } from "../firebase-config";
import { signInWithPopup } from "firebase/auth";
import Cookies from "universal-cookie";

const cookies = new Cookies();

export const Auth = ({ setIsAuth }) => {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  const signInWithGoogle = async () => {
    setError(null);
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, provider);
      cookies.set("auth-token", result.user.refreshToken, { path: "/" });
      setIsAuth(true);
    } catch (err) {
      console.error(err);
      setError("Sign-in didn't go through. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-mark" aria-hidden="true">
          ⌘
        </div>
        <h1 className="auth-title">Commons</h1>
        <p className="auth-subtitle">
          A handful of rooms for your group to talk in real time.
        </p>

        <button
          className="auth-button"
          onClick={signInWithGoogle}
          disabled={loading}
        >
          <svg className="google-icon" viewBox="0 0 18 18" width="18" height="18">
            <path
              fill="#4285F4"
              d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.71v2.26h2.9c1.7-1.57 2.7-3.87 2.7-6.61z"
            />
            <path
              fill="#34A853"
              d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.96v2.33A9 9 0 0 0 9 18z"
            />
            <path
              fill="#FBBC05"
              d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.17.28-1.7V4.97H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.03l2.99-2.33z"
            />
            <path
              fill="#EA4335"
              d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.97l2.99 2.33C4.66 5.17 6.65 3.58 9 3.58z"
            />
          </svg>
          {loading ? "Signing in…" : "Continue with Google"}
        </button>

        {error && <p className="auth-error">{error}</p>}

        <p className="auth-footnote">
          Your messages are only visible to people in the same room.
        </p>
      </div>
    </div>
  );
};
