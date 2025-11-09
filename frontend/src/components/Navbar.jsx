import { motion } from "framer-motion";
import { FileUp, LayoutList, MessageSquareText } from "lucide-react";

const tabs = [
  { key: "ocr", label: "OCR", icon: FileUp },
  { key: "quiz", label: "Quiz", icon: LayoutList },
  { key: "chat", label: "Chat", icon: MessageSquareText },
];

export default function Sidebar({ active, onChange }) {
  return (
    <aside className="hidden sm:flex h-screen sticky top-0 w-56 flex-col border-r border-red-900 bg-black">
      <div className="p-5 flex flex-col gap-4">
        <div>
          <h1 className="text-xl font-bold text-red-500">CrimsonMind</h1>
          <p className="text-xs text-gray-400">Oh · that's · how</p>
        </div>
        <nav className="flex flex-col gap-1">
          {tabs.map(({ key, label, icon: Icon }) => {
            const isActive = active === key;
            return (
              <button
                key={key}
                onClick={() => onChange(key)}
                className={`group relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-all
                  ${isActive ? "text-white bg-red-800" : "text-gray-400 hover:text-white hover:bg-red-950"}`}
              >
                <Icon size={18} />
                <span className="font-medium">{label}</span>
              </button>
            );
          })}
        </nav>
        <div className="mt-auto text-xs text-gray-500 border-t border-red-900 pt-3">
          Dark Red Theme
        </div>
      </div>
    </aside>
  );
}



