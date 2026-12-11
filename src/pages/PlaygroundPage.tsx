import { useEffect, useState } from 'react';
import { Check, FileCode2, Play, Plus, RotateCcw, Save, Share2, Terminal } from 'lucide-react';
import { PLAYGROUND_EXAMPLES } from '../data/practice';
import { PlaygroundFile } from '../types/pythonverse';
import { simulatePythonExecution, SimulatedExecutionResult } from '../utils/pythonEngine';
import { CodeEditor } from '../components/CodeEditor';

const PLAYGROUND_STORAGE_KEY = 'pythonverse_playground_files_v1';

export function PlaygroundPage() {
  const [selectedExampleId, setSelectedExampleId] = useState(PLAYGROUND_EXAMPLES[0].id);
  const [files, setFiles] = useState<PlaygroundFile[]>(() => {
    try {
      const saved = localStorage.getItem(PLAYGROUND_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PlaygroundFile[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return PLAYGROUND_EXAMPLES[0].files;
  });
  const [activeFileId, setActiveFileId] = useState<string>(files[0].id);
  const [result, setResult] = useState<SimulatedExecutionResult | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [sharedNotice, setSharedNotice] = useState(false);

  const currentExample =
    PLAYGROUND_EXAMPLES.find((ex) => ex.id === selectedExampleId) || PLAYGROUND_EXAMPLES[0];
  const activeFile = files.find((f) => f.id === activeFileId) || files[0];

  useEffect(() => {
    if (!files.some((f) => f.id === activeFileId)) {
      setActiveFileId(files[0].id);
    }
  }, [files, activeFileId]);

  const handleRun = () => {
    const preset =
      activeFile.content.trim() === currentExample.files[0]?.content.trim()
        ? currentExample.simulatedOutput
        : undefined;
    setResult(simulatePythonExecution(activeFile.content, preset));
  };

  const handleSelectExample = (exampleId: string) => {
    const ex = PLAYGROUND_EXAMPLES.find((e) => e.id === exampleId);
    if (!ex) return;
    setSelectedExampleId(ex.id);
    setFiles(ex.files.map((f) => ({ ...f })));
    setActiveFileId(ex.files[0].id);
    setResult(null);
  };

  const handleReset = () => {
    setFiles(currentExample.files.map((f) => ({ ...f })));
    setActiveFileId(currentExample.files[0].id);
    setResult(null);
  };

  const handleAddFile = () => {
    const idx = files.length + 1;
    const newFile: PlaygroundFile = {
      id: `file-${Date.now()}`,
      name: `module_${idx}.py`,
      content: `# Additional module ${idx}\nprint("Loaded module_${idx}")\n`,
    };
    setFiles((prev) => [...prev, newFile]);
    setActiveFileId(newFile.id);
  };

  const handleSave = () => {
    try {
      localStorage.setItem(PLAYGROUND_STORAGE_KEY, JSON.stringify(files));
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 1800);
    } catch {
      // Ignore storage error
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setSharedNotice(true);
      setTimeout(() => setSharedNotice(false), 1800);
    } catch {
      setSharedNotice(true);
      setTimeout(() => setSharedNotice(false), 1800);
    }
  };

  const updateActiveContent = (next: string) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === activeFile.id ? { ...f, content: next } : f))
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#FACC15]">
            Browser Coding Environment · Simulated Python 3.12 Preview
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#0B1120] dark:text-[#F4F5F7] mt-1">
            Python Playground
          </h1>
          <p className="text-sm text-[#475569] dark:text-[#A1A8B8] mt-1">
            Write multi-file Python snippets or inspect scientific & API presets. Execution runs strictly inside an isolated browser simulation—never on the host application server.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Choose example program"
            value={selectedExampleId}
            onChange={(e) => handleSelectExample(e.target.value)}
            className="px-3 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-white dark:bg-[#101218] text-xs font-medium text-[#0B1120] dark:text-[#F4F5F7]"
          >
            {PLAYGROUND_EXAMPLES.map((ex) => (
              <option key={ex.id} value={ex.id}>
                Example: {ex.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-white dark:bg-[#101218] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] text-xs font-medium text-[#0B1120] dark:text-[#F4F5F7] transition-colors"
          >
            {savedNotice ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Save className="w-3.5 h-3.5" />}
            <span>{savedNotice ? 'Saved' : 'Save'}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-white dark:bg-[#101218] hover:bg-[#F3F5F8] dark:hover:bg-[#161922] text-xs font-medium text-[#0B1120] dark:text-[#F4F5F7] transition-colors"
          >
            {sharedNotice ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{sharedNotice ? 'Link copied' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Multi-file Editor + Output Terminal */}
      <div className="rounded-xl border border-[#E3E7EE] dark:border-[#1F2430] bg-white dark:bg-[#101218] overflow-hidden">
        {/* File Tabs Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2 border-b border-[#E3E7EE] dark:border-[#1F2430] bg-[#F3F5F8] dark:bg-[#12151E]">
          <div className="flex items-center gap-1 overflow-x-auto">
            {files.map((file) => (
              <button
                key={file.id}
                type="button"
                onClick={() => setActiveFileId(file.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md font-mono text-xs whitespace-nowrap transition-colors ${
                  file.id === activeFile.id
                    ? 'bg-white dark:bg-[#1C212D] text-[#0B1120] dark:text-[#FACC15] font-semibold shadow-xs'
                    : 'text-[#64748B] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7]'
                }`}
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>{file.name}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={handleAddFile}
              aria-label="Add Python file"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs text-[#64748B] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New file</span>
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E3E7EE] dark:border-[#2E3648] bg-white dark:bg-[#101218] text-xs font-medium text-[#475569] dark:text-[#A1A8B8] hover:text-[#0B1120] dark:hover:text-[#F4F5F7] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={handleRun}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Run</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E3E7EE] dark:divide-[#1F2430]">
          <div className="lg:col-span-7 min-w-0">
            <CodeEditor
              value={activeFile.content}
              onChange={updateActiveContent}
              onRun={handleRun}
              ariaLabel={`Playground editor for ${activeFile.name}`}
              minHeightClass="min-h-[380px]"
            />
          </div>

          <div className="lg:col-span-5 bg-[#FAFBFD] dark:bg-[#080A0F] p-5 flex flex-col justify-between min-h-[380px] min-w-0">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#A1A8B8]">
                <span className="inline-flex items-center gap-2 font-medium">
                  <Terminal className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#FACC15]" />
                  <span>Terminal Output</span>
                </span>
                <span className="font-mono text-[11px] text-[#64748B] dark:text-[#737B8C]">
                  {result ? result.runtimeLabel : 'Simulated Runtime Ready'}
                </span>
              </div>

              {!result ? (
                <p className="font-mono text-xs text-[#64748B] dark:text-[#737B8C] leading-6">
                  Click "Run" (or press Ctrl/Cmd + Enter) to evaluate {activeFile.name} in the browser simulation.
                </p>
              ) : result.stderr ? (
                <pre className="font-mono text-xs text-rose-600 dark:text-rose-400 whitespace-pre-wrap leading-6">
                  {result.stderr}
                </pre>
              ) : (
                <pre className="font-mono text-xs text-[#0B1120] dark:text-[#E5E7EB] whitespace-pre-wrap leading-6">
                  {result.stdout.join('\n')}
                </pre>
              )}
            </div>

            <div className="pt-4 border-t border-[#E3E7EE] dark:border-[#1B202C] text-[11px] text-[#64748B] dark:text-[#737B8C] space-y-1">
              <p>{currentExample.description}</p>
              {currentExample.simulatedNote && <p>{currentExample.simulatedNote}</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
