import { useRef, useState, type FormEvent } from "react";
import { ShieldCheck, IdCard, Landmark, UploadCloud, CheckCircle2, FileText, ChevronLeft, MapPin, Building2, Store, Link2, Check, X } from "lucide-react";

type Role = "provider" | "customer";

function PhotoUpload({ file, setFile, n }: { file: File | null; setFile: (f: File | null) => void; n: number }) {
  const ref = useRef<HTMLInputElement>(null);
  const [err, setErr] = useState("");
  return (
    <div className={`sn-vcard ${file ? "is-done" : ""}`}>
      <div className="sn-step">{file ? <CheckCircle2 size={18} /> : <span>{n}</span>}<strong>Passport Photo</strong></div>
      {file ? (
        <div className="sn-uploaded"><FileText size={15} /><span>{file.name} uploaded</span>
          <button type="button" aria-label="Remove photo" onClick={() => setFile(null)}><X size={15} /></button></div>
      ) : (
        <button type="button" className="sn-drop" onClick={() => ref.current?.click()}>
          <UploadCloud size={26} /><strong>Upload Profile Passport</strong><small>JPEG, PNG or PDF (Max 5MB)</small>
        </button>
      )}
      {err && <p className="sn-auth-error">{err}</p>}
      <input ref={ref} type="file" hidden accept="image/jpeg,image/png,application/pdf" aria-label="Passport photo"
        onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; if (f.size > 5 * 1024 * 1024) return setErr("File is larger than 5MB."); setErr(""); setFile(f); }} />
    </div>
  );
}

function IdField({ n, label, icon, value, setValue, done }: { n: number; label: string; icon: React.ReactNode; value: string; setValue: (v: string) => void; done: boolean }) {
  return (
    <label className="sn-idfield">
      <span className="sn-step">{done ? <CheckCircle2 size={18} /> : <span>{n}</span>}<strong>{label}</strong></span>
      <span className="sn-field">{icon}<input inputMode="numeric" maxLength={11} value={value} placeholder="11-digit number"
        onChange={(e) => setValue(e.target.value.replace(/\D/g, "").slice(0, 11))} /><small>{value.length}/11</small></span>
    </label>
  );
}

export function VerifyFlow({ role, onBack, onDone }: { role: Role; onBack: () => void; onDone: () => void }) {
  const provider = role === "provider";
  const [step, setStep] = useState<"verify" | "business">("verify");
  const [nin, setNin] = useState("");
  const [bvn, setBvn] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function submitVerify(e: FormEvent) {
    e.preventDefault();
    if (provider && bvn.length !== 11) return setError("BVN must be 11 digits.");
    if (nin.length !== 11) return setError("NIN must be 11 digits.");
    if (!photo) return setError("Please upload your passport photo.");
    setError(""); setLoading(true);
    setTimeout(() => { setLoading(false); provider ? setStep("business") : onDone(); }, 700);
  }

  if (step === "business") return <BusinessDetails onBack={() => setStep("verify")} onDone={onDone} />;

  return (
    <main className="sn-auth">
      <form className="sn-auth-card" onSubmit={submitVerify} noValidate>
        <header className="sn-auth-top"><button type="button" aria-label="Back" onClick={onBack}><ChevronLeft size={22} /></button><h2>Verification</h2></header>
        <div className="sn-trust"><span><ShieldCheck size={22} /></span><div><h1>Trust & Safety</h1><p>We need to verify your identity to protect our community.</p></div></div>
        <div className="sn-vstack">
          {provider && <IdField n={1} label="BVN" icon={<Landmark size={16} />} value={bvn} setValue={setBvn} done={bvn.length === 11} />}
          <IdField n={provider ? 2 : 1} label="NIN" icon={<IdCard size={16} />} value={nin} setValue={setNin} done={nin.length === 11} />
          <PhotoUpload n={provider ? 3 : 2} file={photo} setFile={setPhoto} />
          {error && <p className="sn-auth-error" role="alert">{error}</p>}
          <button type="submit" className="sn-btn-primary" disabled={loading}>{loading ? "Verifying…" : provider ? "Continue" : "Upload & Finish"}</button>
          <p className="sn-fine">Your details are encrypted and only used for identity checks.</p>
        </div>
      </form>
    </main>
  );
}

const INDUSTRIES = ["Fashion & Apparel", "Beauty & Skincare", "Electronic & Gadgets", "Food & Groceries", "Furnitures & Homes", "Health & Wellness", "Services", "Digital Products", "Others"];
const AREAS = ["Lekki, Lagos", "Ikeja, Lagos", "Yaba, Lagos", "Surulere, Lagos", "Victoria Island, Lagos", "Ajah, Lagos"];

function BusinessDetails({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const [industry, setIndustry] = useState("Services");
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const toSlug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (address.trim().length < 3) return setError("Please enter your business address.");
    if (name.trim().length < 2) return setError("Please enter your business name.");
    if (slug.length < 3) return setError("Store URL needs at least 3 characters.");
    setError(""); setLoading(true);
    setTimeout(onDone, 800);
  }

  return (
    <main className="sn-auth">
      <form className="sn-auth-card" onSubmit={submit} noValidate>
        <header className="sn-auth-top"><button type="button" aria-label="Back" onClick={onBack}><ChevronLeft size={22} /></button><h2>Business Details</h2></header>
        <h1 className="sn-biz-title">Tell us about your <em>Business</em></h1>
        <p className="sn-auth-sub">Just a few details, then we’ll create your store and your free ShiftNear page.</p>

        <section className="sn-biz-sec">
          <h3><Building2 size={16} /> Choose your industry</h3>
          <p className="sn-hint">This helps us prepare a more relevant starting point.</p>
          <div className="sn-chips" role="radiogroup" aria-label="Industry">
            {INDUSTRIES.map((i) => (
              <button key={i} type="button" role="radio" aria-checked={industry === i} className={industry === i ? "is-active" : ""} onClick={() => setIndustry(i)}>
                {industry === i && <Check size={14} />}{i}</button>
            ))}
          </div>
        </section>

        <div className="sn-auth-form">
          <label>Business Address
            <span className="sn-field"><MapPin size={16} /><input list="sn-areas" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="123 Broad street, Lagos" /></span>
            <datalist id="sn-areas">{AREAS.map((a) => <option key={a} value={a} />)}</datalist>
          </label>
          <label>Store Currency
            <span className="sn-hint">Prices, orders and reports will be recorded in this currency. You can change it later in settings.</span>
            <span className="sn-field"><span className="sn-flag" aria-hidden><i /><i /><i /></span><input value="Nigerian Naira (NGN)" readOnly /></span>
          </label>
          <label>Business Name
            <span className="sn-hint">Enter the name customers will see</span>
            <span className="sn-field"><Store size={16} /><input value={name} placeholder="Winner Fashion"
              onChange={(e) => { setName(e.target.value); if (!touched) setSlug(toSlug(e.target.value)); }} /></span>
          </label>
          <label>Store URL
            <span className="sn-field"><Link2 size={16} /><input value={slug} placeholder="winner-fashion"
              onChange={(e) => { setTouched(true); setSlug(toSlug(e.target.value)); }} /><span className="sn-suffix">.shiftnear.com</span></span>
          </label>
          <div className="sn-note">We’ll create your store, publish your <strong>{slug || "your-store"}.shiftnear.com</strong> page, and add the essential pages automatically.</div>
          {error && <p className="sn-auth-error" role="alert">{error}</p>}
          <button type="submit" className="sn-btn-primary" disabled={loading}>{loading ? "Creating your store…" : "Create my store"}</button>
        </div>
      </form>
    </main>
  );
}
