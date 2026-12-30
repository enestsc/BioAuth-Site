"use client";

// Uydurma skor üretmez: ekranlar uygulamanın emülatör görüntüleri, senaryo cevapları ise ya telefonda
// gözlenen denemeler ya da güvenlik kapısının yazılı kuralıdır; her kartta hangisi olduğu belirtilir.

import Image from "next/image";
import { useState } from "react";
import { SectionHeading } from "@/components/ProjectUI";

const steps = [
  { image: "/demo/consent.png", title: "Consent", text: "Enrollment starts with a plain explanation and a consent the user has to tick. Nothing is recorded before it." },
  { image: "/demo/id-card.png", title: "ID card", text: "The chip of the identity card is read over NFC and checked by the server." },
  { image: "/demo/verify.png", title: "Face capture", text: "Changing the payout account asks for the face again, for that one change." },
  { image: "/demo/result.png", title: "Answer", text: "The app shows the answer and what each check found. This screen shows a retry." },
];

const scenarios = [
  { name: "Your own live face", answer: "Accept", source: "Observed on a phone, one person, pilot thresholds", why: "Face, anti-spoofing, capture quality and pulse all produced usable evidence that passed." },
  { name: "Your photo on a tablet", answer: "Reject", source: "Observed on a phone, one person, pilot thresholds", why: "The anti-spoofing score was below the threshold. The face itself can still match, which is why it is not enough on its own." },
  { name: "Another person's photo", answer: "Reject", source: "Observed on a phone on the second try; the first try asked to retry", why: "The face does not match the enrolled person, and that alone is enough to reject." },
  { name: "A dark or blurred capture", answer: "Retry", source: "Safety gate rule", why: "Poor quality is not attack evidence. The app asks for a new capture and changes nothing." },
];

export function Walkthrough() {
  const [step, setStep] = useState(0);
  const [scenario, setScenario] = useState(0);
  const current = steps[step];
  const chosen = scenarios[scenario];

  return <>
    <section className="content-section" aria-labelledby="walk-title">
      <div id="walk-title"><SectionHeading number="01" label="THE APPLICATION" title="Step by step." description="Screens from the Android application (Turkish interface, emulator with a test account)." /></div>
      <div className="walk">
        <div className="walk-steps" role="group" aria-label="Steps">
          {steps.map((item, index) => <button type="button" key={item.title} aria-pressed={step === index} onClick={() => setStep(index)}>
            <span>{index + 1}</span><strong>{item.title}</strong><small>{item.text}</small>
          </button>)}
        </div>
        <Image className="walk-screen" src={current.image} alt={`App screen: ${current.title}. ${current.text}`} width={536} height={1064} priority />
      </div>
    </section>
    <section className="content-section" aria-labelledby="try-title">
      <div id="try-title"><SectionHeading number="02" label="THE ANSWERS" title="What happens if…" description="Pick a situation and see the answer the server gives." /></div>
      <div className="walk-scenarios" role="group" aria-label="Situations">
        {scenarios.map((item, index) => <button type="button" key={item.name} aria-pressed={scenario === index} onClick={() => setScenario(index)}>{item.name}</button>)}
      </div>
      <div className="walk-answer" data-answer={chosen.answer} aria-live="polite">
        <strong>{chosen.answer}</strong><p>{chosen.why}</p><small>{chosen.source}</small>
      </div>
    </section>
    <section className="content-section" aria-labelledby="console-title">
      <div id="console-title"><SectionHeading number="03" label="THE OPERATOR SIDE" title="A read-only console." description="Sessions and their outcomes as an operator sees them. The rows are synthetic sample data." /></div>
      <Image className="walk-console" src="/demo/console.png" alt="Operator console listing verification sessions with sample data" width={1280} height={584} />
    </section>
  </>;
}
