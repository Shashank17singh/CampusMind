import { useState } from "react";
import { Link } from "react-router-dom";

import { Button, buttonClasses } from "../components/ui";

const EXAMPLES = [
  {
    question: "When is the research proposal due?",
    answer: "Submit your proposal by Friday at 5 p.m. Include a research question and two sources.",
    source: "Research Methods syllabus, section 2",
  },
  {
    question: "What should I bring to the statistics lab?",
    answer: "Bring a laptop with a spreadsheet app. Download the sample dataset before class.",
    source: "Applied Statistics lab guide, section 1",
  },
];

const TASKS = ["Choose a research topic", "Find two sources", "Draft the proposal"];

export default function DemoPage() {
  const [questionIndex, setQuestionIndex] = useState<number | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const example = questionIndex === null ? null : EXAMPLES[questionIndex];

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-12">
      <header className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b border-rule pb-6">
        <div>
          <h1 className="page-title">CampusMind guest demo</h1>
          <p className="mt-2 text-muted">Ask a sample course question or try the planner.</p>
        </div>
        <Link to="/login" className={buttonClasses()}>Log in</Link>
      </header>

      <div className="grid gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section aria-labelledby="sample-chat" className="panel min-w-0 p-5 sm:p-6">
          <h2 id="sample-chat" className="font-display text-xl">Course chat</h2>
          <div className="mt-4 flex flex-col items-start gap-2">
            {EXAMPLES.map(({ question }, index) => (
              <Button
                key={question}
                aria-pressed={questionIndex === index}
                variant={questionIndex === index ? "primary" : "secondary"}
                className="max-w-full !whitespace-normal py-2 text-left"
                onClick={() => setQuestionIndex(index)}
              >
                {question}
              </Button>
            ))}
          </div>
          <div aria-live="polite" className="mt-5 border-t border-rule pt-4">
            {example ? (
              <>
                <p>{example.answer}</p>
                <p className="mt-2 text-sm text-muted">Sample source: {example.source}</p>
              </>
            ) : (
              <p className="text-sm text-muted">Choose a question to see a sample answer.</p>
            )}
          </div>
        </section>

        <section aria-labelledby="sample-planner" className="panel min-w-0 p-5 sm:p-6">
          <h2 id="sample-planner" className="font-display text-xl">Study planner</h2>
          <p className="mt-2 text-sm text-muted">Research proposal checklist</p>
          <ul className="mt-3 divide-y divide-rule">
            {TASKS.map((task) => (
              <li key={task}>
                <label className="flex min-h-11 cursor-pointer items-center gap-3 py-2">
                  <input
                    type="checkbox"
                    className="size-4 accent-accent"
                    checked={completed.includes(task)}
                    onChange={() => setCompleted((tasks) =>
                      tasks.includes(task) ? tasks.filter((item) => item !== task) : [...tasks, task],
                    )}
                  />
                  {task}
                </label>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted" role="status">
            {completed.length} of {TASKS.length} complete
          </p>
        </section>
      </div>
      <p className="mt-5 text-sm text-muted">Fictional course material. Checklist changes reset when you leave.</p>
    </main>
  );
}
