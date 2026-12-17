import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Check, Copy, RotateCcw, Sparkles, Square } from 'lucide-react';
import {
  AMEXO_INITIAL_MESSAGE,
  AMEXO_SUGGESTED_QUESTIONS,
  matchAmexoFallback,
} from '../data/amexoKnowledge';
import { SplitReveal } from './SplitReveal';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  mode?: 'live' | 'demo';
  relatedPrompts?: string[];
}

export const AmexoSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'amexo-init',
      role: 'assistant',
      text: AMEXO_INITIAL_MESSAGE,
      mode: 'demo',
    },
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [connectionMode, setConnectionMode] = useState<'checking' | 'live' | 'demo'>('demo');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages, isStreaming]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const handleReset = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsStreaming(false);
    setMessages([
      {
        id: 'amexo-init-' + Date.now(),
        role: 'assistant',
        text: AMEXO_INITIAL_MESSAGE,
        mode: connectionMode === 'live' ? 'live' : 'demo',
      },
    ]);
  };

  const handleStop = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsStreaming(false);
  };

  const sendMessage = async (rawQuery: string) => {
    const trimmed = rawQuery.trim();
    if (!trimmed || isStreaming) return;

    const userMsg: ChatMessage = {
      id: 'user-' + Date.now(),
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setIsStreaming(true);

    const botId = 'bot-' + (Date.now() + 1);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const apiMessages = nextHistory.slice(-16).map((m) => ({
        role: m.role,
        content: m.text,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        throw new Error(`fallback_${res.status}`);
      }

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('text/event-stream')) {
        throw new Error('fallback_non_sse');
      }

      setConnectionMode('live');
      setMessages((prev) => [...prev, { id: botId, role: 'assistant', text: '', mode: 'live' }]);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let accumulated = '';
      let streamDone = false;

      while (!streamDone) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const chunks = buffer.split('\n\n');
        buffer = chunks.pop() || '';

        for (const chunk of chunks) {
          const dataLine = chunk.split('\n').find((l) => l.startsWith('data:'));
          if (!dataLine) continue;
          const payloadStr = dataLine.slice(5).trim();
          if (payloadStr === '[DONE]') {
            streamDone = true;
            break;
          }
          try {
            const evt = JSON.parse(payloadStr) as {
              type?: string;
              text?: string;
              message?: string;
            };
            if (evt.type === 'delta' && evt.text) {
              accumulated += evt.text;
              setMessages((prev) =>
                prev.map((m) => (m.id === botId ? { ...m, text: accumulated } : m))
              );
            } else if (evt.type === 'error' && !accumulated) {
              throw new Error(evt.message || 'stream_error');
            } else if (evt.type === 'done') {
              streamDone = true;
            }
          } catch (parseErr) {
            if (parseErr instanceof Error && parseErr.message !== 'Unexpected end of JSON input') {
              if (!accumulated) throw parseErr;
            }
          }
        }
      }

      if (!accumulated) {
        throw new Error('empty_stream');
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setIsStreaming(false);
        return;
      }

      // Honest Demo Mode fallback when server-side AI credentials aren't configured
      setConnectionMode('demo');
      const fallback = matchAmexoFallback(trimmed);

      // Brief natural response pause
      await new Promise((r) => setTimeout(r, prefersReducedMotion ? 50 : 240));

      setMessages((prev) => {
        const withoutEmpty = prev.filter((m) => !(m.id === botId && !m.text));
        return [
          ...withoutEmpty,
          {
            id: botId,
            role: 'assistant',
            text: fallback.reply,
            mode: 'demo',
            relatedPrompts: fallback.relatedPrompts,
          },
        ];
      });
    } finally {
      abortRef.current = null;
      setIsStreaming(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <section
      id="amexo"
      aria-labelledby="amexo-heading"
      className="relative bg-[#FFFFFF] text-[#101010] py-24 sm:py-32 lg:py-40 border-t border-[#292929]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 sm:mb-16 flex flex-wrap items-center justify-between gap-4 border-b border-[#292929]/15 pb-4">
          <span className="font-mono-meta text-xs tracking-[0.16em] text-[#292929] uppercase">
            06 — AMEXO ASSISTANT
          </span>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#292929]/15 bg-[#F5F3EE] px-3.5 py-1.5">
            <span
              className={`h-2 w-2 rounded-full ${
                connectionMode === 'live' ? 'bg-emerald-600' : 'bg-[#FF4B26]'
              }`}
              aria-hidden="true"
            />
            <span className="font-mono-meta text-[10px] tracking-[0.12em] text-[#101010] uppercase">
              {connectionMode === 'live'
                ? 'LIVE AI CONNECTED'
                : 'DEMO MODE · KNOWLEDGE BASE ACTIVE'}
            </span>
          </div>
        </div>

        {/* Distinct Conversational Studio Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Column: Editorial Intro & Suggested Prompts */}
          <div className="lg:col-span-5 space-y-8">
            <h2
              id="amexo-heading"
              className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.92] text-[clamp(2.4rem,5.2vw,4.8rem)]"
            >
              <SplitReveal
                lines={['MEET AMEXO.', 'MY DIGITAL', 'ASSISTANT.']}
                accentWord="AMEXO."
                accentClassName="text-[#FF4B26]"
              />
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-[#292929] max-w-md">
              Explore Mithesh&apos;s portfolio, services, pricing packages, development workflow,
              and technology stack through a calm conversational interface.
            </p>

            <div className="space-y-3">
              <p className="font-mono-meta text-[11px] tracking-[0.14em] text-[#292929]/70 uppercase">
                SUGGESTED QUESTIONS
              </p>
              <div className="flex flex-wrap gap-2">
                {AMEXO_SUGGESTED_QUESTIONS.map((question) => (
                  <button
                    key={question}
                    type="button"
                    disabled={isStreaming}
                    onClick={() => sendMessage(question)}
                    data-cursor="pointer"
                    className="rounded-full border border-[#292929]/20 bg-[#F5F3EE] px-4 py-2 font-mono-meta text-[11px] tracking-[0.06em] text-[#101010] uppercase transition-all duration-200 hover:border-[#FF4B26] hover:bg-[#FF4B26] hover:text-[#FFFFFF] disabled:opacity-50"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#292929]/12 bg-[#F5F3EE]/70 p-4 text-xs leading-relaxed text-[#292929]">
              <strong className="font-semibold text-[#101010]">Transparency Note:</strong>{' '}
              {connectionMode === 'live'
                ? 'AMEXO is connected to a live server-side AI endpoint. API keys remain strictly server-side.'
                : 'Currently running in Demo Mode using Mithesh’s structured, verified portfolio knowledge base. When server-side AI credentials are configured on Netlify, AMEXO upgrades automatically to live AI responses.'}
            </div>
          </div>

          {/* Right Column: Clean Editorial Conversational Surface */}
          <div className="lg:col-span-7">
            <div className="flex flex-col overflow-hidden rounded-3xl border border-[#292929]/15 bg-[#F5F3EE] shadow-[0_24px_60px_-25px_rgba(16,16,16,0.12)]">
              {/* Header Bar */}
              <div className="flex items-center justify-between border-b border-[#292929]/12 bg-[#FFFFFF] px-5 sm:px-7 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#101010] text-[#F5F3EE]">
                    <Sparkles className="h-4 w-4 text-[#FF4B26]" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold tracking-[0.04em] text-[#101010] uppercase">
                      AMEXO
                    </div>
                    <div className="font-mono-meta text-[10px] tracking-[0.1em] text-[#292929]/70 uppercase">
                      {isStreaming
                        ? 'THINKING...'
                        : connectionMode === 'live'
                          ? 'LIVE ASSISTANT'
                          : 'DEMO MODE · VERIFIED PORTFOLIO DATA'}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  data-cursor="pointer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#292929]/15 bg-[#F5F3EE] px-3 py-1.5 font-mono-meta text-[10px] tracking-[0.1em] text-[#292929] uppercase transition-colors hover:border-[#101010] hover:text-[#101010]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>RESET</span>
                </button>
              </div>

              {/* Message Feed */}
              <div
                ref={logRef}
                role="log"
                aria-live="polite"
                aria-label="AMEXO conversation messages"
                className="flex h-[420px] sm:h-[460px] flex-col gap-4 overflow-y-auto px-5 sm:px-7 py-6"
              >
                <AnimatePresence initial={false}>
                  {messages.map((msg) => {
                    const isUser = msg.role === 'user';
                    return (
                      <motion.div
                        key={msg.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`group relative max-w-[90%] sm:max-w-[82%] rounded-2xl px-5 py-3.5 text-sm sm:text-[15px] leading-relaxed whitespace-pre-line ${
                            isUser
                              ? 'bg-[#101010] text-[#F5F3EE] rounded-br-sm'
                              : 'bg-[#FFFFFF] text-[#101010] border border-[#292929]/10 rounded-bl-sm shadow-xs'
                          }`}
                        >
                          {msg.text}

                          {!isUser && msg.text && (
                            <div className="mt-2.5 flex items-center justify-between gap-4 border-t border-[#292929]/10 pt-2">
                              <span className="font-mono-meta text-[9px] tracking-[0.12em] text-[#292929]/55 uppercase">
                                {msg.mode === 'live' ? 'AMEXO · LIVE AI' : 'AMEXO · DEMO MODE'}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopy(msg.id, msg.text)}
                                aria-label="Copy response"
                                className="inline-flex items-center gap-1 font-mono-meta text-[10px] text-[#292929]/60 transition-colors hover:text-[#FF4B26]"
                              >
                                {copiedId === msg.id ? (
                                  <>
                                    <Check className="h-3 w-3 text-[#FF4B26]" />
                                    <span>COPIED</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3 w-3" />
                                    <span>COPY</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Related follow-up prompts */}
                        {!isUser && msg.relatedPrompts && msg.relatedPrompts.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {msg.relatedPrompts.map((prompt) => (
                              <button
                                key={prompt}
                                type="button"
                                disabled={isStreaming}
                                onClick={() => sendMessage(prompt)}
                                className="rounded-full border border-[#292929]/15 bg-[#FFFFFF] px-3 py-1 font-mono-meta text-[10px] tracking-[0.06em] text-[#292929] uppercase transition-colors hover:border-[#FF4B26] hover:text-[#FF4B26]"
                              >
                                {prompt}
                              </button>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {isStreaming && messages[messages.length - 1]?.role === 'user' && (
                  <div className="flex items-start">
                    <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-[#292929]/10 bg-[#FFFFFF] px-4 py-3">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#FF4B26]" />
                      <span
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#292929]/40"
                        style={{ animationDelay: '0.15s' }}
                      />
                      <span
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#292929]/40"
                        style={{ animationDelay: '0.3s' }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Clean Input Bar */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-3 border-t border-[#292929]/12 bg-[#FFFFFF] px-4 sm:px-6 py-3.5"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Mithesh's work, pricing, or process..."
                  aria-label="Ask AMEXO a question"
                  className="flex-1 bg-transparent py-2 text-sm sm:text-[15px] text-[#101010] placeholder:text-[#292929]/45 focus:outline-none"
                />

                {isStreaming ? (
                  <button
                    type="button"
                    onClick={handleStop}
                    aria-label="Stop response"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#101010] text-[#FFFFFF] transition-colors hover:bg-[#FF4B26]"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    aria-label="Send message"
                    data-cursor="pointer"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#101010] text-[#FFFFFF] transition-all hover:bg-[#FF4B26] disabled:opacity-30 disabled:hover:bg-[#101010]"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
