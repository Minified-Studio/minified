"use client";

import { useState } from "react";

type Question = { q: string; options: string[]; answer: number; why: string };

/** Self-check for a lesson. Pick an answer for each question, then check. Nothing is stored or sent. */
export function Quiz({ questions }: { questions: Question[] }) {
  const [picked, setPicked] = useState<(number | null)[]>(() =>
    questions.map(() => null),
  );
  const [checked, setChecked] = useState(false);
  const score = picked.filter((p, i) => p === questions[i].answer).length;
  const complete = picked.every((p) => p !== null);

  return (
    <div className="mt-6 space-y-6">
      {questions.map((item, qi) => (
        <fieldset key={item.q} className="border border-graphite bg-carbon p-5">
          <legend className="px-2 font-mono text-xs text-slate">
            Question {qi + 1} of {questions.length}
          </legend>
          <p className="font-display font-bold">{item.q}</p>
          <ul className="mt-3 space-y-2">
            {item.options.map((option, oi) => {
              const correct = checked && oi === item.answer;
              const wrong = checked && picked[qi] === oi && oi !== item.answer;
              return (
                <li key={option}>
                  <label
                    className={`flex cursor-pointer items-start gap-3 border p-3 transition-colors ${
                      correct
                        ? "border-lime bg-lime/10"
                        : wrong
                          ? "border-slate"
                          : "border-graphite hover:border-slate"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`q${qi}`}
                      className="mt-1"
                      checked={picked[qi] === oi}
                      disabled={checked}
                      onChange={() =>
                        setPicked(picked.map((p, i) => (i === qi ? oi : p)))
                      }
                    />
                    <span>
                      {option}
                      {correct && (
                        <span className="ml-2 font-mono text-xs text-lime">
                          correct
                        </span>
                      )}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
          {checked && <p className="mn-rise mt-3 text-sm text-slate">{item.why}</p>}
        </fieldset>
      ))}
      <div className="flex flex-wrap items-center gap-4">
        {checked ? (
          <>
            <p className="font-mono text-sm text-lime">
              {score} of {questions.length} correct
            </p>
            <button
              type="button"
              className="border border-graphite px-4 py-2 font-mono text-sm hover:border-slate"
              onClick={() => {
                setPicked(questions.map(() => null));
                setChecked(false);
              }}
            >
              Try again
            </button>
          </>
        ) : (
          <button
            type="button"
            disabled={!complete}
            className="border border-lime px-4 py-2 font-mono text-sm text-lime disabled:border-graphite disabled:text-slate"
            onClick={() => setChecked(true)}
          >
            Check answers
          </button>
        )}
      </div>
    </div>
  );
}
