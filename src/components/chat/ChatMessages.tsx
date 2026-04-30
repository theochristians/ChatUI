import { useEffect, useRef } from 'react';
import { Bot, User, AlertCircle, Clock } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Message } from '../../pages/Chat';

interface ChatMessagesProps {
  messages: Message[];
  isLoading?: boolean;
  loadingText?: string;
}

function ErrorBubble({ text, resetAt }: { text: string; resetAt?: string }) {
  return (
    <div className="rounded-2xl rounded-bl-sm border border-red-200 bg-red-50 px-4 py-3 text-sm">
      <div className="flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
        <p className="text-red-700 leading-relaxed">{text}</p>
      </div>
      {resetAt && (
        <div className="mt-2.5 flex items-center gap-1.5 border-t border-red-200 pt-2.5">
          <Clock className="w-3.5 h-3.5 text-red-400 flex-shrink-0" />
          <p className="text-xs text-red-500">
            Bisa dipakai lagi pada <span className="font-semibold">{resetAt}</span>
          </p>
        </div>
      )}
    </div>
  );
}

function MarkdownContent({ text }: { text: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        // Paragraf — spacing natural
        p: ({ children }) => (
          <p className="leading-relaxed mb-3 last:mb-0">{children}</p>
        ),
        // Heading
        h1: ({ children }) => (
          <h1 className="text-base font-semibold text-slate-900 mt-4 mb-2 first:mt-0">{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-sm font-semibold text-slate-900 mt-3 mb-1.5 first:mt-0">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-sm font-semibold text-slate-800 mt-3 mb-1 first:mt-0">{children}</h3>
        ),
        // Bold & italic
        strong: ({ children }) => (
          <strong className="font-semibold text-slate-900">{children}</strong>
        ),
        em: ({ children }) => (
          <em className="italic text-slate-700">{children}</em>
        ),
        // List — indentasi bersih
        ul: ({ children }) => (
          <ul className="my-2 space-y-1 pl-1">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="my-2 space-y-1 pl-1 list-decimal list-inside">{children}</ol>
        ),
        li: ({ children }) => (
          <li className="flex gap-2 text-slate-700 leading-relaxed">
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-violet-400 flex-shrink-0" />
            <span>{children}</span>
          </li>
        ),
        // Code inline
        code: ({ inline, children }: { inline?: boolean; children?: React.ReactNode }) =>
          inline ? (
            <code className="bg-slate-100 text-violet-700 text-xs font-mono px-1.5 py-0.5 rounded">
              {children}
            </code>
          ) : (
            <code className="block bg-slate-900 text-slate-100 text-xs font-mono p-3 rounded-xl overflow-x-auto my-3 leading-relaxed">
              {children}
            </code>
          ),
        pre: ({ children }) => <>{children}</>,
        // Blockquote
        blockquote: ({ children }) => (
          <blockquote className="border-l-2 border-violet-300 pl-3 my-2 text-slate-500 italic">
            {children}
          </blockquote>
        ),
        // Horizontal rule
        hr: () => <hr className="my-3 border-slate-200" />,
      }}
    >
      {text}
    </ReactMarkdown>
  );
}

export default function ChatMessages({
  messages,
  isLoading = false,
  loadingText = 'Sedang memproses permintaan...',
}: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6">
      <div className="max-w-3xl mx-auto space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${
              message.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {message.sender === 'bot' && (
              <div className="flex-shrink-0 self-start mt-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center ${
                  message.isError ? 'bg-red-100' : 'bg-violet-600'
                }`}>
                  {message.isError
                    ? <AlertCircle className="w-4 h-4 text-red-400" />
                    : <Bot className="w-4 h-4 text-white" />
                  }
                </div>
              </div>
            )}

            <div className="group max-w-[78%]">
              {message.isError ? (
                <ErrorBubble text={message.text} resetAt={message.resetAt} />
              ) : message.sender === 'user' ? (
                <div className="rounded-2xl rounded-br-sm bg-violet-600 px-4 py-3 text-sm text-white">
                  <p className="whitespace-pre-wrap break-words leading-relaxed">{message.text}</p>
                </div>
              ) : (
                <div className="rounded-2xl rounded-bl-sm bg-white border border-slate-200 shadow-sm px-4 py-3 text-sm text-slate-800">
                  <MarkdownContent text={message.text} />
                </div>
              )}

              <p className={`text-[10px] mt-1 opacity-0 group-hover:opacity-100 transition-opacity ${
                message.sender === 'user' ? 'text-right text-slate-400' : 'text-slate-400'
              }`}>
                {message.timestamp.toLocaleTimeString('id-ID', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>

            {message.sender === 'user' && (
              <div className="flex-shrink-0 self-start mt-1">
                <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="flex-shrink-0 self-start mt-1">
              <div className="w-7 h-7 rounded-full bg-violet-600 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm shadow-sm px-4 py-3">
              <p className="text-xs text-slate-500 mb-2">{loadingText}</p>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce [animation-delay:-0.2s]" />
                <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce [animation-delay:-0.1s]" />
                <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce" />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}