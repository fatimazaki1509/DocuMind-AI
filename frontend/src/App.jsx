import { useState } from "react";
import ReactMarkdown from "react-markdown";

import {
  LayoutDashboard,
  Upload,
  Library,
  History,
  Settings,
  Sparkles,
  FileText,
  Boxes,
 Search,
  BrainCircuit,
  Send,
  ShieldCheck,
  Bot,
  Moon,
} from "lucide-react";

function SidebarItem({ icon, title, active, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`group relative flex items-center gap-5 px-6 py-5 rounded-3xl transition-all duration-300 cursor-pointer overflow-hidden
      ${
        active
          ? "bg-gradient-to-r from-purple-500/25 to-pink-500/10 border border-purple-400/20 shadow-[0_0_35px_rgba(168,85,247,0.18)]"
          : "hover:bg-white/[0.04]"
      }`}
    >
      {active && (
        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-purple-400 to-pink-500 rounded-full"></div>
      )}

      <div
        className={`p-3 rounded-2xl transition-all duration-300
        ${
          active
            ? "bg-purple-500/20 text-pink-400"
            : "bg-white/[0.03] text-white/70 group-hover:text-white"
        }`}
      >
        {icon}
      </div>

      <span
        className={`text-[18px] font-medium tracking-wide
        ${active ? "text-white" : "text-white/80 group-hover:text-white"}`}
      >
        {title}
      </span>
    </div>
  );
}

function StatCard({
  icon,
  title,
  value,
  subtitle,
  iconBg,
  iconColor,
  gradient,
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[34px] border border-white/10 p-7 backdrop-blur-3xl bg-gradient-to-br ${gradient}
      hover:scale-[1.02] hover:border-white/20 transition-all duration-500 shadow-[0_10px_40px_rgba(0,0,0,0.35)]`}
    >
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 blur-3xl rounded-full"></div>

      <div className="relative flex items-start gap-5">
        <div
          className={`w-16 h-16 rounded-3xl flex items-center justify-center ${iconBg} shadow-lg`}
        >
          <div className={iconColor}>{icon}</div>
        </div>

        <div className="overflow-hidden">
          <p className="text-white/45 text-sm tracking-wide">{title}</p>

          <h2 className="text-[22px] font-bold mt-2 truncate">{value}</h2>

          <p className="text-white/35 mt-3 text-sm">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [chunks, setChunks] = useState([]);

  const [loading, setLoading] = useState(false);

  const [selectedFile, setSelectedFile] = useState(null);

  const [uploading, setUploading] = useState(false);

  const [uploadMessage, setUploadMessage] = useState("");

  const [historyData, setHistoryData] = useState([]);

  const [libraryData, setLibraryData] = useState([]);

  const [pdfName, setPdfName] = useState("");
  const [totalPages, setTotalPages] = useState(0);
  const [totalChunks, setTotalChunks] = useState(0);

  const [activeTab, setActiveTab] = useState("ask");

  const [darkMode, setDarkMode] = useState(true);

  // ================= ASK QUESTION =================

  const askQuestion = async () => {
    if (!question.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/ask?question=${encodeURIComponent(question)}`
      );

      const data = await response.json();

      setAnswer(data.answer || "No answer found.");

      setChunks(data.chunks_used || []);

      setHistoryData((prev) => [
        {
          question,
          answer: data.answer,
          time: new Date().toLocaleTimeString(),
        },
        ...prev,
      ]);
    } catch (error) {
      console.log(error);

      setAnswer("Something went wrong while fetching answer.");
    }

    setLoading(false);
  };

  // ================= UPLOAD PDF =================

  const uploadPDF = async () => {
    if (!selectedFile) return;

    setUploading(true);

    const formData = new FormData();

    formData.append("file", selectedFile);

    try {
      const response = await fetch("http://127.0.0.1:8000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      setPdfName(data.pdf_name || selectedFile.name);
      setTotalPages(data.pages || 0);
      setTotalChunks(data.chunks || 0);

      setLibraryData((prev) => [
        {
          name: data.pdf_name || selectedFile.name,
          pages: data.pages,
          chunks: data.chunks,
        },
        ...prev,
      ]);

      setUploadMessage(data.message || "PDF uploaded successfully!");
    } catch (error) {
      console.log(error);

      setUploadMessage("Upload failed.");
    }

    setUploading(false);
  };

  return (
    <div
      className={`relative flex min-h-screen overflow-hidden ${
        darkMode
          ? "bg-[#020617] text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      {/* BACKGROUND GLOWS */}

      <div className="absolute top-[-350px] right-[-200px] w-[900px] h-[900px] bg-purple-700/25 blur-[220px] rounded-full"></div>

      <div className="absolute bottom-[-300px] left-[-200px] w-[800px] h-[800px] bg-blue-700/20 blur-[220px] rounded-full"></div>

      {/* SIDEBAR */}

      <div className="w-[320px] bg-[#050816]/85 backdrop-blur-3xl border-r border-white/10 px-7 py-9 flex flex-col justify-between relative z-10">
        <div>
          {/* LOGO */}

          <div className="mb-16">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-purple-500 blur-xl opacity-60 rounded-full"></div>

                <div className="relative w-14 h-14 rounded-3xl bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 flex items-center justify-center shadow-[0_0_40px_rgba(168,85,247,0.5)]">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
              </div>

              <div>
                <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-purple-300 via-pink-400 to-blue-400 text-transparent bg-clip-text">
                  DocuMind AI
                </h1>

                <p className="text-white/40 mt-1 text-sm">
                  Understand. Search. Discover.
                </p>
              </div>
            </div>
          </div>

          {/* MENU */}

          <div className="space-y-4">
            <SidebarItem
              icon={<LayoutDashboard className="w-6 h-6" />}
              title="Ask AI"
              active={activeTab === "ask"}
              onClick={() => setActiveTab("ask")}
            />

            {/* PDF Upload */}

            <div className="space-y-3">
              <label className="cursor-pointer block">
                <div className="group relative flex items-center gap-5 px-6 py-5 rounded-3xl transition-all duration-300 overflow-hidden hover:bg-white/[0.04] border border-white/5">
                  <div className="p-3 rounded-2xl bg-white/[0.03] text-white/70">
                    <Upload className="w-6 h-6" />
                  </div>

                  <div>
                    <span className="text-[18px] font-medium tracking-wide text-white/80 block">
                      Upload PDF
                    </span>

                    {selectedFile && (
                      <span className="text-sm text-purple-300 truncate block mt-1">
                        {selectedFile.name}
                      </span>
                    )}
                  </div>
                </div>

                <input
                  type="file"
                  accept=".pdf"
                  hidden
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                />
              </label>

              {selectedFile && (
                <button
                  onClick={uploadPDF}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 text-white font-semibold hover:scale-[1.02] transition-all duration-300 shadow-[0_0_25px_rgba(236,72,153,0.35)]"
                >
                  {uploading ? "Uploading..." : "Upload Selected PDF"}
                </button>
              )}

              {uploadMessage && (
                <div className="text-green-400 text-sm px-2">
                  {uploadMessage}
                </div>
              )}
            </div>

            <SidebarItem
              icon={<Library className="w-6 h-6" />}
              title="Library"
              active={activeTab === "library"}
              onClick={() => setActiveTab("library")}
            />

            <SidebarItem
              icon={<History className="w-6 h-6" />}
              title="History"
              active={activeTab === "history"}
              onClick={() => setActiveTab("history")}
            />

            <SidebarItem
              icon={<Settings className="w-6 h-6" />}
              title="Settings"
              active={activeTab === "settings"}
              onClick={() => setActiveTab("settings")}
            />
          </div>
        </div>

        {/* BOTTOM CARD */}

        <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-purple-500/15 to-blue-500/10 p-7 backdrop-blur-3xl">
          <div className="relative">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>

              <h2 className="text-2xl font-bold">DocuMind AI</h2>
            </div>

            <p className="text-white/50 text-[15px] leading-8">
              Your intelligent companion for semantic search and AI powered
              document understanding.
            </p>
          </div>
        </div>
      </div>

      {/* MAIN */}

      <div className="flex-1 px-10 py-10 relative z-10 overflow-y-auto">
        
        {/* SETTINGS */}

        {activeTab === "settings" && (
          <div>
            <h1 className="text-5xl font-bold mb-10">Settings</h1>

            <div className="p-8 rounded-3xl border border-white/10 bg-white/[0.03] max-w-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">Dark Mode</h2>

                  <p className="text-white/50 mt-2">
                    Toggle application theme
                  </p>
                </div>

                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-4 rounded-2xl bg-purple-500/20 hover:bg-purple-500/30 transition-all"
                >
                  <Moon className="w-6 h-6 text-purple-300" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* LIBRARY */}

        {activeTab === "library" && (
          <div>
            <h1 className="text-5xl font-bold mb-10">Library</h1>

            <div className="space-y-5">
              {libraryData.length === 0 ? (
                <p className="text-white/50">No PDFs uploaded yet.</p>
              ) : (
                libraryData.map((pdf, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-3xl border border-white/10 bg-white/[0.03]"
                  >
                    <h2 className="text-2xl font-semibold text-purple-300">
                      {pdf.name}
                    </h2>

                    <div className="flex gap-8 mt-4 text-white/60">
                      <p>{pdf.pages} Pages</p>

                      <p>{pdf.chunks} Chunks</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* HISTORY */}

        {activeTab === "history" && (
          <div>
            <h1 className="text-5xl font-bold mb-10">History</h1>

            <div className="space-y-5">
              {historyData.length === 0 ? (
                <p className="text-white/50">No history yet.</p>
              ) : (
                historyData.map((item, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-3xl border border-white/10 bg-white/[0.03]"
                  >
                    <h2 className="text-2xl text-purple-300 font-semibold">
                      {item.question}
                    </h2>

                    <p className="text-white/60 mt-4 line-clamp-3">
                      {item.answer}
                    </p>

                    <p className="text-white/30 mt-4 text-sm">
                      {item.time}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ASK AI */}

        {activeTab === "ask" && (
          <>
            <div className="flex items-start justify-between mb-12">
              <div>
                <div className="flex items-center gap-4">
                  <h1 className="text-[56px] font-extrabold tracking-tight leading-none">
                    Hello,{" "}
                    <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-500 text-transparent bg-clip-text">
                      Fatima!
                    </span>
                  </h1>

                  <div className="text-[45px] animate-pulse">👋</div>
                </div>

                <p className="text-white/60 mt-5 text-[22px] leading-relaxed max-w-[850px]">
                  Ask anything about your PDF using semantic AI search.
                </p>
              </div>
            </div>

            {/* STATS */}

            <div className="grid grid-cols-4 gap-6 mb-10">
              <StatCard
                icon={<FileText className="w-8 h-8" />}
                title="Document"
                value={pdfName || "No PDF"}
                subtitle="Uploaded PDF"
                iconBg="bg-purple-500/20"
                iconColor="text-purple-300"
                gradient="from-white/[0.06] to-white/[0.02]"
              />

              <StatCard
                icon={<Boxes className="w-8 h-8" />}
                title="Pages"
                value={totalPages}
                subtitle="Total Pages"
                iconBg="bg-blue-500/20"
                iconColor="text-blue-300"
                gradient="from-white/[0.06] to-white/[0.02]"
              />

              <StatCard
                icon={<Search className="w-8 h-8" />}
                title="Chunks"
                value={totalChunks}
                subtitle="Semantic Chunks"
                iconBg="bg-green-500/20"
                iconColor="text-green-300"
                gradient="from-white/[0.06] to-white/[0.02]"
              />

              <StatCard
                icon={<BrainCircuit className="w-8 h-8" />}
                title="Model"
                value="Phi"
                subtitle="Ollama Local LLM"
                iconBg="bg-pink-500/20"
                iconColor="text-pink-300"
                gradient="from-white/[0.06] to-white/[0.02]"
              />
            </div>

            {/* ASK BOX */}

            <div className="relative overflow-hidden rounded-[38px] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.03] backdrop-blur-3xl p-8 shadow-[0_0_70px_rgba(168,85,247,0.08)] mb-10">
              <div className="flex items-center gap-5">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask something about your document..."
                  className="flex-1 bg-[#0B1120]/80 border border-white/10 rounded-[28px] px-7 py-6 text-xl outline-none text-white placeholder:text-white/30"
                />

                <button
                  onClick={askQuestion}
                  className="group flex items-center gap-3 px-9 py-6 rounded-[28px] bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 text-white font-semibold text-xl shadow-[0_0_35px_rgba(236,72,153,0.45)]"
                >
                  <Send className="w-6 h-6" />

                  {loading ? "Thinking..." : "Ask"}
                </button>
              </div>
            </div>

            {/* ANSWER */}

            <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-[#0B1120]/90 to-[#111827]/60 backdrop-blur-3xl p-8">
              <div className="relative flex items-center gap-4 mb-8">
                <div className="relative w-14 h-14 rounded-3xl bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>

                <h2 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-blue-400 text-transparent bg-clip-text">
                  DocuMind AI Answer
                </h2>
              </div>

              <div className="border border-white/10 rounded-[36px] p-8 bg-[#0B1120]/60">
                <div className="text-white/90 text-[20px] leading-10 prose prose-invert max-w-none">
                  {loading ? (
                    "Thinking..."
                  ) : (
                    <ReactMarkdown>
                      {answer || "Your AI response will appear here."}
                    </ReactMarkdown>
                  )}
                </div>

                <div className="mt-8 flex items-center gap-3 text-white/40 text-sm">
                  <ShieldCheck className="w-4 h-4 text-green-400" />

                  <span>
                    Generated using Ollama + FAISS + Sentence Transformers
                  </span>
                </div>
              </div>

              {/* CHUNKS */}

              {chunks.length > 0 && (
                <div className="mt-8 border border-white/10 rounded-[32px] p-6 bg-gradient-to-br from-white/[0.04] to-white/[0.02] backdrop-blur-2xl">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-purple-500/20 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-purple-300" />
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          Retrieved Context
                        </h3>

                        <p className="text-white/40 text-sm">
                          Semantic search results used for generating the answer
                        </p>
                      </div>
                    </div>

                    <div className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white/60">
                      {chunks.length} Sources
                    </div>
                  </div>

                  <div className="space-y-4 max-h-[320px] overflow-y-auto pr-2">
                    {chunks.map((chunk, index) => (
                      <div
                        key={index}
                        className="group p-5 rounded-2xl border border-white/10 bg-[#0B1120]/60 hover:bg-white/[0.04] transition-all duration-300"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white">
                            {index + 1}
                          </div>

                          <span className="text-sm font-medium text-purple-300">
                            Context Source
                          </span>
                        </div>

                        <p className="text-white/55 text-sm leading-7 line-clamp-4">
                          {chunk}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;