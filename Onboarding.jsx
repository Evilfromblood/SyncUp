import { useState } from "react";
import { motion } from "framer-motion";

export default function Onboarding({ next }) {
  const [step, setStep] = useState(1);

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
    else next();
  };

  return (
    <motion.div
      className="screen"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
    >
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2 className="title">Set Your Vibe</h2>
        <span>Step {step} of 4</span>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${step * 25}%` }}
        />
      </div>

      {step === 1 && (
        <>
          <h3>What are you into?</h3>
          <p className="subtitle">Select your interests</p>
          <div className="card">Music</div>
          <div className="card">Gaming</div>
          <div className="card">Tech</div>
        </>
      )}

      {step === 2 && (
        <>
          <h3>What's your mood?</h3>
          <div className="card">Fun</div>
          <div className="card">Relax</div>
          <div className="card">Talk</div>
        </>
      )}

      {step === 3 && (
        <>
          <h3>How do you want to connect?</h3>
          <div className="card">Event</div>
          <div className="card active">Group</div>
          <div className="card">One-on-One</div>
        </>
      )}

      {step === 4 && (
        <>
          <h3>Accessibility preferences</h3>
          <div className="card">Text Only</div>
          <div className="card">Voice to Text</div>
          <div className="card active">Sign Language</div>
        </>
      )}

      <div className="button" onClick={nextStep}>
        {step === 4 ? "Find Matches →" : "Next →"}
      </div>
    </motion.div>
  );
}
