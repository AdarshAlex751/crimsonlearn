import { useState } from "react";
import Sidebar from "./components/Navbar";
import OCRUpload from "./components/OCRUpload";
import QuizGenerator from "./components/QuizGenerator";
import ChatBot from "./components/ChatBot";

export default function App() {
  const [active, setActive] = useState("ocr");
  const [notes, setNotes] = useState("");

  return (
    <div className="min-h-screen bg-black text-gray-100 flex">
      <Sidebar active={active} onChange={setActive} />
      <main className="flex-1 p-6 md:p-10 bg-gradient-to-br from-black to-red-950">
        <div className="max-w-4xl mx-auto">
          {active === "ocr" && <OCRUpload setNotes={setNotes} />}
          {active === "quiz" && <QuizGenerator notes={notes} />}
          {active === "chat" && <ChatBot notes={notes} />}
        </div>
      </main>
    </div>
  );
}



