import { useEffect, useState } from "react";
import logo from "@/assets/shiftnear-logo.png.asset.json";
import chooseArt from "@/assets/onboarding-choose.png.asset.json";
import connectArt from "@/assets/onboarding-connect.png.asset.json";

const slides = [
  {
    art: chooseArt.url,
    title: "Choose with confidence",
    body: "Compare profiles, ratings, reviews, and services to find the right person for the job",
  },
  {
    art: connectArt.url,
    title: "Connect. Book. Get it done",
    body: "Contact services providers, discuss your needs, and arrange the service that works for you",
  },
];

export function IntroFlow({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(-1);

  useEffect(() => {
    if (step !== -1) return;
    const t = setTimeout(() => setStep(0), 2200);
    return () => clearTimeout(t);
  }, [step]);

  if (step === -1) {
    return (
      <button type="button" className="sn-splash" onClick={() => setStep(0)} aria-label="Continue">
        <img src={logo.url} alt="SHIFTNEAR" className="sn-splash-logo" />
        <p>Find and Book trusted vendors Near You</p>
      </button>
    );
  }

  const slide = slides[step] ?? slides[0]!;
  const last = step === slides.length - 1;
  return (
    <main className="sn-onboard">
      <div className="sn-onboard-card" key={step}>
        <img src={slide.art} alt="" className="sn-onboard-art" />
        <div className="sn-dots" aria-label={`Step ${step + 1} of ${slides.length}`}>
          {slides.map((_, i) => <span key={i} className={i === step ? "is-active" : ""} />)}
        </div>
        <h1>{slide.title}</h1>
        <p>{slide.body}</p>
        <div className="sn-onboard-actions">
          <button type="button" className="sn-btn-primary" onClick={() => (last ? onDone() : setStep(step + 1))}>
            {last ? "Get Started" : "Next"}
          </button>
          {!last && <button type="button" className="sn-btn-soft" onClick={onDone}>Skip</button>}
        </div>
      </div>
    </main>
  );
}
