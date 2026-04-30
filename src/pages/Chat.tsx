import { useState, useRef } from 'react';
import ChatHeader from '../components/chat/ChatHeader';
import ChatMessages from '../components/chat/ChatMessages';
import ChatInput from '../components/chat/ChatInput';
import {
  sendChatMessageGemini,
  sendChatMessageQwen,
} from '../services/apiServices/ChatAPI';
import { ChatApiError } from '../services/models/ChatApiError';

export interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
  isError?: boolean;
  resetAt?: string;
}

const geminiModels = new Set(['gemma-4-31b-it']);
const RETRY_DELAYS_MS = [2000, 4000, 8000];

const cleanAssistantResponse = (text: string): string => {
  const afterThoughtBlock = text.match(/<\/thought>\s*([\s\S]*)/i);
  if (afterThoughtBlock?.[1]?.trim()) return afterThoughtBlock[1].trim();

  return text
    .replace(/<thought>[\s\S]*?<\/thought>/gi, '')
    .replace(/<\/?thought>/gi, '')
    .trim();
};

const getLoadingText = (attempt: number, elapsed: number): string => {
  if (attempt > 0) return `Koneksi lambat, mencoba ulang... (percobaan ${attempt + 1})`;
  if (elapsed > 60) return 'Model sedang memproses — hampir selesai...';
  if (elapsed > 30) return 'Model besar butuh waktu lebih lama, mohon tunggu...';
  return 'Sedang memproses permintaan...';
};

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Halo! Saya AI assistant. Pilih model AI di atas dan mulai chat!',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);

  const [selectedModel, setSelectedModel] = useState('qwen3.6-flash');
  const [dailyUsage, setDailyUsage] = useState(0);
  const [maxDailyUsage, setMaxDailyUsage] = useState(20);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Sedang memproses permintaan...');

  const elapsedRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const attemptRef = useRef(0);

  const sleep = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

  const startElapsedTimer = () => {
    elapsedRef.current = 0;
    timerRef.current = setInterval(() => {
      elapsedRef.current += 1;
      setLoadingText(getLoadingText(attemptRef.current, elapsedRef.current));
    }, 1000);
  };

  const stopElapsedTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const sendToSelectedApi = (text: string) => {
    if (geminiModels.has(selectedModel)) return sendChatMessageGemini(text, selectedModel);
    return sendChatMessageQwen(text, selectedModel);
  };

  const handleSendMessage = async (text: string) => {
    if (text.trim() === '' || isLoading) return;

    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), text, sender: 'user', timestamp: new Date() },
    ]);
    setIsLoading(true);
    attemptRef.current = 0;
    startElapsedTimer();

    let lastError: unknown;

    for (let i = 0; i <= RETRY_DELAYS_MS.length; i++) {
      try {
        const apiResponse = await sendToSelectedApi(text);

        // Selalu sync usage dari API
        if (apiResponse.rate_limit) {
          setDailyUsage(apiResponse.rate_limit.used);
          setMaxDailyUsage(apiResponse.rate_limit.limit);
        }

        // API mengembalikan HTTP 200 tapi status "error" (misal limit habis)
        if (apiResponse.status === 'error') {
          stopElapsedTimer();
          setMessages((prev) => [
            ...prev,
            {
              id: (Date.now() + 1).toString(),
              text: apiResponse.message ?? 'Terjadi kesalahan dari server.',
              sender: 'bot',
              timestamp: new Date(),
              isError: true,
              resetAt: apiResponse.rate_limit?.reset_at_wib,
            },
          ]);
          setIsLoading(false);
          return;
        }

        stopElapsedTimer();
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            text: cleanAssistantResponse(apiResponse.res_ai ?? ''),
            sender: 'bot',
            timestamp: new Date(),
          },
        ]);
        setIsLoading(false);
        return;
      } catch (error) {
        lastError = error;

        const isRetryable =
          error instanceof ChatApiError ? error.retryable !== false : false;

        if (!isRetryable || i === RETRY_DELAYS_MS.length) break;

        const retryAfterMs =
          error instanceof ChatApiError && error.retryAfterSeconds
            ? error.retryAfterSeconds * 1000
            : RETRY_DELAYS_MS[i];

        attemptRef.current = i + 1;
        setLoadingText(`Menunggu ${Math.ceil(retryAfterMs / 1000)}s sebelum coba ulang...`);
        await sleep(retryAfterMs);
      }
    }

    stopElapsedTimer();
    setMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 1).toString(),
        text:
          lastError instanceof ChatApiError
            ? lastError.message
            : 'Terjadi kesalahan saat menghubungi API.',
        sender: 'bot',
        timestamp: new Date(),
        isError: true,
      },
    ]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      <ChatHeader
        selectedModel={selectedModel}
        onModelChange={setSelectedModel}
        dailyUsage={dailyUsage}
        maxDailyUsage={maxDailyUsage}
      />
      <ChatMessages messages={messages} isLoading={isLoading} loadingText={loadingText} />
      <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
    </div>
  );
}