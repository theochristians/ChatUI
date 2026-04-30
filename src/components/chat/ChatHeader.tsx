import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

interface ChatHeaderProps {
  selectedModel: string;
  onModelChange: (model: string) => void;
  dailyUsage: number;
  maxDailyUsage: number;
}

const models = [
  { label: "Qwen 3.6 Flash", value: "qwen3.6-flash", tag: "Fast" },
  { label: "Qwen 3.6 Plus", value: "qwen3.6-plus", tag: "Plus" },
  { label: "DeepSeek V3.2", value: "deepseek-v3.2", tag: "New" },
  { label: "Gemma 4 31B", value: "gemma-4-31b-it", tag: "Open" },
];

export default function ChatHeader({
  selectedModel,
  onModelChange,
  dailyUsage,
  maxDailyUsage,
}: ChatHeaderProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const currentModel = models.find((m) => m.value === selectedModel) ?? models[0];
  const usagePct = Math.round((dailyUsage / maxDailyUsage) * 100);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="bg-white border-b border-slate-200 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-6">

        <div>
          <h1 className="text-xl font-bold text-slate-900 leading-tight">Chat AI</h1>
          <p className="text-xs text-slate-400 mt-0.5">Choose your AI model</p>
        </div>

        <div className="flex items-center gap-4">

          {/* Custom Model Dropdown */}
          <div className="relative" ref={ref}>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-br from-violet-600 to-purple-700 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:from-violet-700 hover:to-purple-800 transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <span>{currentModel.label}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
              />
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-52 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden py-1">
                {models.map((model) => {
                  const isSelected = model.value === selectedModel;
                  return (
                    <button
                      key={model.value}
                      onClick={() => {
                        onModelChange(model.value);
                        setOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-4 py-2.5 text-sm text-left transition-colors duration-100 ${
                        isSelected
                          ? "bg-violet-50 text-violet-700 font-semibold"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span>{model.label}</span>
                      <span className="flex items-center gap-1.5">
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                            isSelected
                              ? "bg-violet-100 text-violet-600"
                              : "bg-slate-100 text-slate-400"
                          }`}
                        >
                          {model.tag}
                        </span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-violet-600" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="text-right">
            <p className="text-[10px] text-slate-400 uppercase tracking-wide font-medium">Daily</p>
            <p className="text-base font-bold text-slate-900 leading-tight">
              {dailyUsage}
              <span className="text-slate-300 font-normal">/{maxDailyUsage}</span>
            </p>
            <div className="mt-1 w-16 h-1 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-600 transition-all duration-500"
                style={{ width: `${usagePct}%` }}
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}