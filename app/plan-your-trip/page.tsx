'use client';

import { useMemo, useState } from 'react';

const questions = [
  { key: 'destination', label: 'Where are you thinking of travelling?', options: ['Europe / Schengen', 'Canada', 'Australia or New Zealand', 'USA or Ireland', 'I am not sure yet'] },
  { key: 'reason', label: 'What best describes your trip?', options: ['Visit family or friends', 'Holiday', 'First-time visa enquiry', 'Flights and accommodation', 'I need help deciding'] },
  { key: 'support', label: 'What would make the next step easier?', options: ['A document checklist', 'A route and flight plan', 'A conversation with the team', 'A simple starting point'] },
];

function recommendation(destination: string, reason: string, support: string) {
  if (support === 'A route and flight plan' || reason === 'Flights and accommodation') return { title: 'Start with travel planning', copy: 'Share your route, dates and budget. TripBhai can confirm the practical options and explain what happens next.', href: '/contact?service=Flights%20and%20travel' };
  if (support === 'A document checklist' || reason === 'First-time visa enquiry') return { title: 'Start with a visit visa enquiry', copy: 'Tell us about ' + destination.toLowerCase() + '. We will explain the relevant checklist and the next conversation.', href: '/contact?service=Visit%20visa%20enquiry' };
  return { title: 'Start with a conversation', copy: 'You do not need every answer before you contact us. A short enquiry helps the team understand your destination and suggest the right next step.', href: '/contact?service=General%20enquiry' };
}

export default function PlanYourTripPage() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const result = useMemo(() => recommendation(answers.destination || 'your destination', answers.reason || '', answers.support || ''), [answers]);
  const complete = questions.every((q) => answers[q.key]);

  return <main className="planner-page">
    <style jsx>{`
      .planner-page{min-height:100vh;background:#f6f1e8;color:#09242a;padding:28px 6vw 80px;font-family:Arial,sans-serif}.planner-top{display:flex;justify-content:space-between;align-items:center;max-width:1180px;margin:0 auto 70px}.planner-brand{font-size:26px;color:#09242a;text-decoration:none}.planner-brand strong{color:#d34f43}.planner-back{color:#09242a;text-decoration:none;border-bottom:1px solid #d34f43;padding-bottom:4px}.planner-layout{max-width:1180px;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:start}.eyebrow{font-size:11px;letter-spacing:.16em;font-weight:700;color:#d34f43}h1{font-family:Georgia,serif;font-size:clamp(42px,6vw,78px);line-height:.98;margin:18px 0 24px;max-width:650px}h1 em{font-weight:400}.intro{font-size:19px;line-height:1.55;color:#647275;max-width:550px}.planner-card{background:#fff;border-radius:26px;padding:28px;box-shadow:0 18px 50px #09242a12}.question{border:0;border-bottom:1px solid #e9dfd1;padding:0 0 22px;margin:0 0 24px}.question:last-of-type{border-bottom:0}.question h2{font-size:18px;margin:0 0 13px}.options{display:flex;flex-wrap:wrap;gap:9px}.option{border:1px solid #d9cec0;background:#fff;color:#09242a;border-radius:999px;padding:10px 13px;font-size:13px;cursor:pointer}.option[aria-pressed=true]{background:#09242a;color:#fff;border-color:#09242a}.primary{display:inline-flex;align-items:center;gap:10px;background:#d34f43;color:#fff;border:0;border-radius:999px;padding:14px 19px;font-weight:700;cursor:pointer}.primary:disabled{opacity:.45;cursor:not-allowed}.result{margin-top:24px;background:#09242a;color:#fff;border-radius:22px;padding:24px}.result h2{font-family:Georgia,serif;font-size:28px;margin:0 0 10px}.result p{color:#d7e0d9;line-height:1.5}.result a{display:inline-block;color:#fff;background:#d34f43;border-radius:999px;padding:11px 15px;text-decoration:none;font-weight:700}.privacy-note{font-size:12px;color:#647275;margin-top:16px;line-height:1.5}@media(max-width:800px){.planner-layout{grid-template-columns:1fr;gap:35px}.planner-top{margin-bottom:40px}.planner-page{padding-left:5vw;padding-right:5vw}}
    `}</style>
    <div className="planner-top"><a className="planner-brand" href="/">Trip<strong>Bhai</strong></a><a className="planner-back" href="/">Back to website ↗</a></div>
    <div className="planner-layout"><section><p className="eyebrow">TRIP BHAI / PLAN YOUR TRIP</p><h1>Find a clearer <em>first step.</em></h1><p className="intro">Answer three quick questions and we will point you towards the most useful starting conversation. This is guidance, not a visa decision.</p></section>
      <section className="planner-card" aria-label="Trip planning questionnaire">{questions.map((q) => <fieldset className="question" key={q.key}><h2>{q.label}</h2><div className="options">{q.options.map((option) => <button className="option" key={option} type="button" aria-pressed={answers[q.key] === option} onClick={() => setAnswers((current) => ({ ...current, [q.key]: option }))}>{option}</button>)}</div></fieldset>)}
        <button className="primary" type="button" disabled={!complete} onClick={() => setSubmitted(true)}>Show my next step ↗</button>{submitted && <div className="result" aria-live="polite"><h2>{result.title}</h2><p>{result.copy}</p><a href={result.href}>Continue to enquiry ↗</a></div>}<p className="privacy-note">Please do not enter passport numbers, bank details or other sensitive information in this tool. Documents should be shared only through an appropriate secure process.</p>
      </section></div>
  </main>;
}
