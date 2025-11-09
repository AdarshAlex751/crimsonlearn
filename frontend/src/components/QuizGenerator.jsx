import { useState } from "react";
import axios from "axios";
import { CheckCircle2, XCircle } from "lucide-react";

export default function QuizGenerator({ notes }) {
  const [quiz, setQuiz] = useState([]);
  const [selected, setSelected] = useState({});
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!notes?.trim()) return alert("Upload notes first!");
    setLoading(true);
    setQuiz([]);
    try {
      const res = await axios.post("http://127.0.0.1:5000/api/generateQuiz", { notes });
      setQuiz(res.data.quiz || []);
    } catch {
      alert("Error generating quiz.");
    } finally {
      setLoading(false);
    }
  };

  const submit = () => {
    let s = 0;
    quiz.forEach((q, i) => {
      if (selected[i] === q.answer) s++;
    });
    setScore(s);
  };

  return (
    <div className="rounded-2xl border border-red-900 bg-black/70 p-6 shadow-lg">
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
        <h2 className="text-lg font-semibold text-red-500">Quiz Generator</h2>
        <button
          onClick={generate}
          disabled={loading}
          className="ml-auto px-4 py-2 rounded-xl text-white bg-red-700 hover:bg-red-600 disabled:opacity-60"
        >
          {loading ? "Generating..." : "Generate Quiz"}
        </button>
      </div>
      {quiz.map((q, qi) => (
        <div key={qi} className="mb-5 p-4 border border-red-900 rounded-xl">
          <p className="mb-3 font-medium">{qi + 1}. {q.question}</p>
          <div className="grid sm:grid-cols-2 gap-2">
            {q.options.map((opt, oi) => {
              const chosen = selected[qi];
              const correct = chosen && chosen === q.answer;
              const wrong = chosen && chosen !== q.answer;
              return (
                <button
                  key={oi}
                  onClick={() => setSelected((s) => ({ ...s, [qi]: opt }))}
                  className={`rounded-lg px-4 py-2 border border-red-800
                    ${chosen === opt ? "bg-red-700 text-white" : "hover:bg-red-950"}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {selected[qi] && (
            <div className="mt-3 flex items-center gap-2 text-sm">
              {selected[qi] === q.answer ? (
                <span className="text-green-500 flex items-center gap-1">
                  <CheckCircle2 size={16} /> Correct
                </span>
              ) : (
                <span className="text-red-400 flex items-center gap-1">
                  <XCircle size={16} /> Correct: {q.answer}
                </span>
              )}
            </div>
          )}
        </div>
      ))}
      {quiz.length > 0 && (
        <div className="flex items-center gap-3">
          <button onClick={submit} className="px-4 py-2 rounded-xl bg-red-700 text-white hover:bg-red-600">
            Submit
          </button>
          {score !== null && (
            <span className="ml-auto text-gray-300">Score: {score}/{quiz.length}</span>
          )}
        </div>
      )}
    </div>
  );
}


