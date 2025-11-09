import { useState } from "react";
import axios from "axios";
import { FileUp, Loader2 } from "lucide-react";

export default function OCRUpload({ setNotes }) {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Choose a file first");
    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://127.0.0.1:5000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setText(res.data.text || "");
      setNotes(res.data.text || "");
    } catch {
      alert("Error extracting text.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-red-900 bg-black/70 p-6 shadow-lg">
      <h2 className="text-lg font-semibold text-red-500">Upload Notes</h2>
      <p className="text-sm text-gray-400">Image or scanned text supported.</p>
      <div className="mt-4 flex flex-col sm:flex-row gap-3 items-center">
        <label className="flex items-center gap-2 cursor-pointer text-gray-200">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="hidden"
          />
          <span className="flex items-center gap-2 px-4 py-2 rounded-xl border border-red-800 bg-red-950">
            <FileUp size={18} /> {file ? file.name : "Choose file"}
          </span>
        </label>
        <button
          onClick={handleUpload}
          disabled={loading}
          className="px-5 py-2 rounded-xl text-white bg-red-700 hover:bg-red-600 disabled:opacity-60"
        >
          {loading ? <Loader2 className="animate-spin inline mr-1" /> : null}
          {loading ? "Processing..." : "Extract Text"}
        </button>
      </div>
      <textarea
        className="mt-5 w-full h-52 p-3 rounded-xl bg-black border border-red-900 text-gray-200 outline-none"
        placeholder="Extracted text will appear here..."
        value={text}
        readOnly
      />
    </div>
  );
}



