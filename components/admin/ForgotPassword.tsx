import React, { useState } from "react";
import { sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";
import { useNavigate } from "react-router-dom";

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      await sendPasswordResetEmail((window as any).auth, email);
      setMessage("Password reset email sent! Check your inbox/spam folder.");
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/user-not-found') {
          setError("No account found with this email.");
      } else {
          setError("Failed to send reset email. Please try again.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-xl p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold text-center mb-4 text-gray-900">Reset Password</h2>
        <p className="text-sm text-gray-600 text-center mb-4">
          Enter the admin email address and we’ll send a reset link.
        </p>

        {error && <p className="text-red-600 mb-2 text-center text-sm">{error}</p>}
        {message && <p className="text-green-600 mb-2 text-center text-sm">{message}</p>}

        <form onSubmit={handleReset} className="space-y-4">
          <input
            type="email"
            required
            className="border border-gray-300 rounded-lg w-full px-3 py-2 focus:ring-o2-primary focus:border-o2-primary bg-white text-gray-900"
            placeholder="admin@o2group.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-o2-primary text-white py-2 rounded-lg hover:bg-o2-secondary font-medium transition"
          >
            Send Reset Email
          </button>

          <p
            className="text-sm text-o2-primary hover:text-o2-secondary text-center cursor-pointer font-medium"
            onClick={() => navigate("/admin/login")}
          >
            Back to Login
          </p>
        </form>
      </div>
    </div>
  );
};