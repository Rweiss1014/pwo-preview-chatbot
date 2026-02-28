"use client";

export default function StarterQuestions({ questions, onSelect }) {
  if (!questions.length) return null;

  return (
    <div className="starter-questions">
      <div className="starter-header">
        <h3>PWO Workshop Assistant</h3>
        <p>Ask me anything about the PWO conversion process. Here are some ideas:</p>
      </div>
      {questions.map((q, i) => (
        <button key={i} className="starter-chip" onClick={() => onSelect(q)}>
          {q}
        </button>
      ))}
    </div>
  );
}
