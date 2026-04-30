import { useState, useRef } from 'react';
import { Send } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSendMessage, disabled = false }: ChatInputProps) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const canSend = input.trim().length > 0 && !disabled;

  const submit = () => {
    if (!canSend) return;
    onSendMessage(input.trim());
    setInput('');
    // Reset textarea height
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    // Auto-grow textarea (max ~5 lines)
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  };

  return (
    <div className="bg-white border-t border-slate-200 px-4 py-4">
      <div className="max-w-3xl mx-auto">
        <div className={`flex items-end gap-3 rounded-xl border transition-colors ${
          disabled
            ? 'border-slate-200 bg-slate-50'
            : 'border-slate-300 bg-white focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-100'
        }`}>
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            rows={1}
            placeholder={disabled ? 'Menunggu respons...' : 'Ketik pesan Anda di sini...'}
            className="flex-1 resize-none bg-transparent px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none disabled:cursor-not-allowed disabled:text-slate-400"
          />
          <button
            onClick={submit}
            disabled={!canSend}
            aria-label="Kirim pesan"
            className="m-2 flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-lg bg-violet-600 text-white transition-all hover:bg-violet-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
        <p className="text-[10px] text-slate-400 mt-2 text-center">
          Enter untuk kirim · Shift + Enter untuk baris baru
        </p>
      </div>
    </div>
  );
}