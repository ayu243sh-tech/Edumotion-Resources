import { useEffect, useState } from "react";
import {
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { Lock, CheckCircle2 } from "lucide-react";
import { auth } from "@/lib/firebase";

function AuthForm() {
  const [mode, setMode] = useState("login"); // "login" | "signup" | "reset"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const friendlyError = (code) => {
    switch (code) {
      case "auth/email-already-in-use": return "That email is already registered — try logging in instead.";
      case "auth/invalid-email": return "That doesn't look like a valid email.";
      case "auth/weak-password": return "Password should be at least 6 characters.";
      case "auth/wrong-password":
      case "auth/invalid-credential": return "Incorrect email or password.";
      case "auth/user-not-found": return "No account found with that email.";
      case "auth/too-many-requests": return "Too many attempts — please wait a bit and try again.";
      default: return "Something went wrong — please try again.";
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "signup") {
        await createUserWithEmailAndPassword(auth, email, password);
      } else if (mode === "login") {
        await signInWithEmailAndPassword(auth, email, password);
      } else if (mode === "reset") {
        await sendPasswordResetEmail(auth, email);
        setResetSent(true);
      }
    } catch (err) {
      setError(friendlyError(err.code));
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (next) => {
    setMode(next);
    setError("");
    setResetSent(false);
    setPassword("");
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-6">
      <div className="max-w-sm w-full bg-white rounded-[20px] border border-[#E7E5E4] p-8 bento-shadow text-center">
        <div className="w-12 h-12 rounded-2xl bg-[#7B1E1E] flex items-center justify-center mx-auto mb-5">
          <Lock className="w-5 h-5 text-[#F5B400]" />
        </div>
        <h1 className="font-display text-2xl font-bold mb-2">EduMotion Resources</h1>
        <p className="text-sm text-[#78716C] mb-6">
          {mode === "login" && "Log in to continue."}
          {mode === "signup" && "Create an account to get started."}
          {mode === "reset" && "We'll email you a link to reset your password."}
        </p>

        {mode !== "reset" && (
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => switchMode("login")}
              className={`flex-1 text-sm font-semibold rounded-full px-4 py-2 ${mode === "login" ? "bg-[#7B1E1E] text-white" : "bg-[#FAF9F6] border border-[#E7E5E4]"}`}
            >
              Log In
            </button>
            <button
              onClick={() => switchMode("signup")}
              className={`flex-1 text-sm font-semibold rounded-full px-4 py-2 ${mode === "signup" ? "bg-[#7B1E1E] text-white" : "bg-[#FAF9F6] border border-[#E7E5E4]"}`}
            >
              Sign Up
            </button>
          </div>
        )}

        {resetSent ? (
          <div className="space-y-4">
            <div className="flex items-center justify-center gap-2 text-[#0F766E] font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5" /> Reset link sent!
            </div>
            <p className="text-xs text-[#78716C]">Check your inbox at {email} for the reset link.</p>
            <button
              onClick={() => switchMode("login")}
              className="text-sm font-semibold text-[#7B1E1E]"
            >
              ← Back to login
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3 text-left">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full border border-[#E7E5E4] rounded-full px-5 py-3 text-sm outline-none focus:border-[#7B1E1E]"
              required
            />
            {mode !== "reset" && (
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full border border-[#E7E5E4] rounded-full px-5 py-3 text-sm outline-none focus:border-[#7B1E1E]"
                required
              />
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#7B1E1E] hover:bg-[#611717] text-white text-sm font-semibold rounded-full px-5 py-3 transition-colors"
            >
              {loading
                ? "Please wait..."
                : mode === "login"
                ? "Log In"
                : mode === "signup"
                ? "Create Account"
                : "Send Reset Link"}
            </button>

            {mode === "login" && (
              <button
                type="button"
                onClick={() => switchMode("reset")}
                className="w-full text-xs text-[#78716C] hover:text-[#7B1E1E] pt-1"
              >
                Forgot password?
              </button>
            )}
            {mode === "reset" && (
              <button
                type="button"
                onClick={() => switchMode("login")}
                className="w-full text-xs text-[#78716C] hover:text-[#7B1E1E] pt-1"
              >
                ← Back to login
              </button>
            )}
          </form>
        )}

        {error && <div className="text-sm text-[#B91C1C] mt-4">{error}</div>}
      </div>
    </div>
  );
}

export default function LoginGate({ children }) {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return unsub;
  }, []);

  if (user === undefined) return null;
  if (!user) return <AuthForm />;

  return children;
}
