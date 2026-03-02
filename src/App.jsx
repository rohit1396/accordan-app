import React, { useState } from "react";
import data from "../data";
import Question from "./components/Question";

const App = () => {
  const [questions, setQuestions] = useState(data);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [info, setInfo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !info.trim()) return;
    const newQuestion = {
      id: questions.length > 0 ? Math.max(...questions.map((q) => q.id)) + 1 : 1,
      title: title.trim(),
      info: info.trim(),
    };
    setQuestions([...questions, newQuestion]);
    setTitle("");
    setInfo("");
    setShowForm(false);
  };

  return (
    <div className="bg-[#cffafe] h-full p-16">
      <div className="w-full sm:w-2/3 bg-white border rounded-md shadow-xl shadow-gray h-full flex flex-col justify-center items-center mx-auto py-10">
        <h1 className="text-3xl sm:text-5xl text-cyan-900 mb-10">Questions</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-cyan-500 text-white px-4 py-2 border rounded-md shadow-lg mb-6 text-lg"
        >
          {showForm ? "Cancel" : "Add +"}
        </button>
        {showForm && (
          <form onSubmit={handleSubmit} className="w-full px-8 mb-6 flex flex-col gap-3">
            <input
              type="text"
              placeholder="Enter question"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-3 text-lg focus:outline-none focus:border-cyan-500"
            />
            <textarea
              placeholder="Enter answer"
              value={info}
              onChange={(e) => setInfo(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-3 text-lg focus:outline-none focus:border-cyan-500"
              rows={3}
            />
            <button
              type="submit"
              className="bg-cyan-900 text-white px-4 py-2 border rounded-md shadow-lg text-lg self-end"
            >
              Submit
            </button>
          </form>
        )}
        <div className="w-full">
          {questions.map((item) => (
            <Question key={item.id} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
