"use client";

import { useId, useState } from "react";
import { CheckCircle2, Lightbulb } from "lucide-react";
import type { Quiz } from "@/lib/quizzes";
import s from "./PracticeCheck.module.css";

function Question({ item }: { item: Quiz }) {
  const group = useId();
  const [selected, setSelected] = useState<number>();
  const [checked, setChecked] = useState(false);
  const right = selected === item.correct;
  const Icon = right ? CheckCircle2 : Lightbulb;

  return (
    <fieldset>
      <legend>{item.question}</legend>
      {item.options.map((option, index) => (
        <label key={index}>
          <input type="radio" name={group} checked={selected === index} onChange={() => {
            setSelected(index);
            setChecked(false);
          }} />
          {option}
        </label>
      ))}
      <button type="button" disabled={selected === undefined || checked} onClick={() => setChecked(true)}>
        Check answer
      </button>
      <div role="status">
        {checked && (
          <div className={s.feedback} data-correct={right}>
            <Icon size={19} aria-hidden="true" />
            <div>
              <strong>{right ? "Correct" : "Try another answer"}</strong>
              <p>{item.explanation}</p>
            </div>
          </div>
        )}
      </div>
    </fieldset>
  );
}

// Deliberately local to this render. Only the route's Quiz owns a pass record.
export default function PracticeCheck({ questions }: { questions: Quiz[] }) {
  return (
    <div className={`not-prose ${s.practice}`} data-practice="">
      <p>Ungraded practice. Take the five-question quiz below to unlock completion.</p>
      {questions.map(item => <Question key={item.question} item={item} />)}
    </div>
  );
}
