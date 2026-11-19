import { useState, type FormEvent } from "react";
import { ChevronLeft, Lock, Mail, User, Eye, EyeOff } from "lucide-react";

type Role = "provider" | "customer";

export function AuthFlow({ onBack, onDone }: { onBack: () => void; onDone: (role: Role, name: string, isNew: boolean) => void }) {
  const [screen, setScreen] = useState<"signup" | "signin">("signup");
  const [role, setRole] = useState<Role>("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState("");

  const signup = screen === "signup";

  function submit(e: FormEvent) {
    e.preventDefault();
    setNotice("");
    if (signup && name.trim().length < 2) return setError("Please enter your full name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Please enter a valid email address.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    setError("");
    setLoading(true);
    setTimeout(() => onDone(role, name.trim() || email.split("@")[0]!, signup), 700);
  }

  function swap(next: "signup" | "signin") {
    setScreen(next);
    setError("");
    setNotice("");
  }

  return (
    <main className="sn-auth">
      <div className="sn-auth-card" key={screen}>
        <header className="sn-auth-top">
          <button type="button" aria-label="Back" onClick={() => (signup ? onBack() : swap("signup"))}><ChevronLeft size={22} /></button>
          <h2>{signup ? "Create Account" : "Sign In"}</h2>
        </header>

        <h1>{signup ? `Join as ${role === "provider" ? "Service provider" : "Customer"}` : "Welcome back"}</h1>
        <p className="sn-auth-sub">
          {signup ? (role === "provider" ? "Find the right client for your service" : "Find the right vendor for your needs") : "Enter your details to access your account."}
        </p>

        {signup && (
          <div className="sn-role" role="tablist" aria-label="Account type">
            {(["provider", "customer"] as const).map((r) => (
              <button key={r} type="button" role="tab" aria-selected={role === r} className={role === r ? "is-active" : ""} onClick={() => setRole(r)}>
                {r === "provider" ? "Service provider" : "Customer"}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={submit} noValidate className="sn-auth-form">
          {signup && (
            <label>Full Name
              <span className="sn-field"><User size={16} /><input value={name} onChange={(e) => setName(e.target.value)} placeholder="Lawal David" autoComplete="name" /></span>
            </label>
          )}
          <label>Email Address
            <span className="sn-field"><Mail size={16} /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="lawaldavid1213@gmail.com" autoComplete="email" /></span>
          </label>
          <label>Password
            <span className="sn-field"><Lock size={16} /><input type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" autoComplete={signup ? "new-password" : "current-password"} />
              <button type="button" className="sn-eye" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(!show)}>{show ? <EyeOff size={16} /> : <Eye size={16} />}</button>
            </span>
          </label>
          {!signup && <button type="button" className="sn-link sn-forgot" onClick={() => setNotice(email ? `A reset link would be sent to ${email}.` : "Enter your email first to reset your password.")}>Forgot password?</button>}
          {error && <p className="sn-auth-error" role="alert">{error}</p>}
          {notice && <p className="sn-auth-notice" role="status">{notice}</p>}
          <button type="submit" className="sn-btn-primary" disabled={loading}>{loading ? "Please wait…" : signup ? "Proceed" : "Sign In"}</button>
        </form>

        <p className="sn-auth-swap">
          {signup ? "Already have an account?" : "Don’t have an account?"}
          <button type="button" className="sn-link" onClick={() => swap(signup ? "signin" : "signup")}>{signup ? "Sign In" : "Sign up"}</button>
        </p>
      </div>
    </main>
  );
}
