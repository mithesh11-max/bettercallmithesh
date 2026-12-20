import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Check, Copy, RotateCcw, Sparkles, Square, X } from 'lucide-react';
import {
  AMEXO_INITIAL_MESSAGE,
  AMEXO_SUGGESTED_QUESTIONS,
  matchAmexoFallback,
} from '../data/amexoKnowledge';
import { EASE_OUT } from '../lib/motion';
import { MarkdownMessage } from './MarkdownMessage';

/* ------------------------------------------------------------------ */
/*  Shared conversation store                                          */
/*  Used by both the AMEXO section and the floating launcher, so the   */
/*  conversation stays in sync wherever it is opened from.             */
/* ------------------------------------------------------------------ */

export interface ChatSource {
  title: string;
  url: string;
}

export interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  /** Internal signal for the status dot only — never shown as a mode label. */
  mode?: 'live' | 'local';
  sources?: ChatSource[];
  relatedPrompts?: string[];
}

interface ChatStore {
  messages: ChatMessage[];
  isStreaming: boolean;
  isSearching: boolean;
  copiedId: string | null;
}

const INITIAL_STORE: ChatStore = {
  messages: [
    {
      id: 'amexo-init',
      role: 'assistant',
      text: AMEXO_INITIAL_MESSAGE,
    },
  ],
  isStreaming: false,
  isSearching: false,
  copiedId: null,
};

let store: ChatStore = INITIAL_STORE;
let activeRequest: AbortController | null = null;
let copyResetTimer: number | null = null;

const listeners = new Set<() => void>();

function emit(): void {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): ChatStore {
  return store;
}

function updateStore(updater: (previous: ChatStore) => ChatStore): void {
  const next = updater(store);
  if (next === store) return;
  store = next;
  emit();
}

export function useAmexoStore(): ChatStore {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function prefersReducedMotionNow(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    if (ms <= 0 || signal?.aborted) {
      resolve();
      return;
    }
    let timer = 0;
    const cleanup = () => {
      window.clearTimeout(timer);
      signal?.removeEventListener('abort', onAbort);
    };
    const onAbort = () => {
      cleanup();
      resolve();
    };
    timer = window.setTimeout(() => {
      cleanup();
      resolve();
    }, ms);
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

function appendMessage(message: ChatMessage): void {
  updateStore((prev) => ({ ...prev, messages: [...prev.messages, message] }));
}

function setMessageText(id: string, text: string): void {
  updateStore((prev) => ({
    ...prev,
    messages: prev.messages.map((message) =>
      message.id === id ? { ...message, text } : message
    ),
  }));
}

function updateMessage(id: string, patch: Partial<ChatMessage>): void {
  updateStore((prev) => ({
    ...prev,
    messages: prev.messages.map((message) =>
      message.id === id ? { ...message, ...patch } : message
    ),
  }));
}

function removeMessage(id: string): void {
  updateStore((prev) => {
    if (!prev.messages.some((message) => message.id === id)) return prev;
    return { ...prev, messages: prev.messages.filter((message) => message.id !== id) };
  });
}

/** Removes any in-flight assistant placeholder that never received text. */
function stripEmptyAssistant(): void {
  updateStore((prev) => {
    const filtered = prev.messages.filter(
      (message) =>
        !(
          message.role === 'assistant' &&
          message.text === '' &&
          !message.id.startsWith('amexo-init')
        )
    );
    if (filtered.length === prev.messages.length) return prev;
    return { ...prev, messages: filtered };
  });
}

/* ------------------------------------------------------------------ */
/*  Public chat actions (shared by section chips, chat form, launcher) */
/* ------------------------------------------------------------------ */

export async function sendAmexoMessage(rawQuery: string): Promise<void> {
  const trimmed = rawQuery.trim();
  if (!trimmed || store.isStreaming) return;

  const userMessage: ChatMessage = {
    id: `user-${Date.now()}`,
    role: 'user',
    text: trimmed,
  };

  updateStore((prev) => ({
    ...prev,
    messages: [...prev.messages, userMessage],
    isStreaming: true,
    isSearching: false,
  }));

  const controller = new AbortController();
  activeRequest = controller;
  const botId = `bot-${Date.now() + 1}`;
  const reduceMotion = prefersReducedMotionNow();

  try {
    // Send real conversation turns (skip the local greeting, cap history length).
    const apiMessages = store.messages
      .filter((message) => !message.id.startsWith('amexo-init') && message.text.trim() !== '')
      .slice(-24)
      .map((message) => ({ role: message.role, content: message.text }));

    let liveStarted = false;
    let accumulated = '';

    // 1) Try the server-side AI gateway (Netlify Function in production,
    //    the same handler via Vite middleware in local dev/preview).
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        throw new Error(`fallback_${response.status}`);
      }

      const contentType = response.headers.get('content-type') ?? '';
      if (!contentType.includes('text/event-stream')) {
        throw new Error('fallback_non_sse');
      }

      liveStarted = true;
      updateStore((prev) => ({
        ...prev,
        messages: [
          ...prev.messages,
          { id: botId, role: 'assistant', text: '', mode: 'live' },
        ],
      }));

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let streamDone = false;

      while (!streamDone) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n');
        const chunks = buffer.split('\n\n');
        buffer = chunks.pop() ?? '';

        for (const chunk of chunks) {
          const dataLines = chunk
            .split('\n')
            .filter((line) => line.startsWith('data:'))
            .map((line) => line.slice(5).trimStart());
          if (!dataLines.length) continue;

          const payloadString = dataLines.join('\n').trim();
          if (!payloadString) continue;
          if (payloadString === '[DONE]') {
            streamDone = true;
            break;
          }

          let event: {
            type?: string;
            text?: string;
            message?: string;
            items?: { title?: string; url?: string }[];
          };
          try {
            event = JSON.parse(payloadString);
          } catch {
            continue;
          }

          if (event.type === 'delta' && event.text) {
            accumulated += event.text;
            if (store.isSearching) {
              updateStore((prev) => ({ ...prev, isSearching: false }));
            }
            setMessageText(botId, accumulated);
          } else if (event.type === 'search') {
            updateStore((prev) => ({ ...prev, isSearching: true }));
          } else if (event.type === 'sources' && Array.isArray(event.items)) {
            const sources = event.items
              .filter((item): item is { title: string; url: string } => Boolean(item?.url))
              .map((item) => ({
                title: String(item.title || item.url),
                url: String(item.url),
              }))
              .slice(0, 6);
            if (sources.length) updateMessage(botId, { sources });
          } else if (event.type === 'error') {
            if (!accumulated) throw new Error(event.message ?? 'stream_error');
            streamDone = true;
          } else if (event.type === 'done') {
            streamDone = true;
          }
        }
      }

      if (!accumulated) {
        throw new Error('empty_stream');
      }

      return;
    } catch (liveError) {
      if (
        controller.signal.aborted ||
        (liveError instanceof DOMException && liveError.name === 'AbortError')
      ) {
        return;
      }

      if (liveStarted) {
        // Keep a partially streamed live response; otherwise fall back below.
        if (accumulated) return;
        removeMessage(botId);
      }
    }

    // 2) Local fallback if every provider failed (network dropped, quota hit, etc.).
    //    Answers verified portfolio questions from the structured knowledge base,
    //    and otherwise says plainly that the AI backend couldn't be reached.
    const fallback = matchAmexoFallback(trimmed);
    await sleep(reduceMotion ? 0 : 220, controller.signal);
    if (controller.signal.aborted) return;

    appendMessage({
      id: botId,
      role: 'assistant',
      text: '',
      mode: 'local',
      relatedPrompts: fallback.relatedPrompts,
    });

    const tokens = fallback.reply.split(/(\s+)/);
    let streamed = '';

    for (const token of tokens) {
      if (controller.signal.aborted) break;
      streamed += token;
      setMessageText(botId, streamed);

      if (token.trim() && !reduceMotion) {
        const isSentenceEnd = /[.!?:]$/.test(token.trim());
        await sleep(isSentenceEnd ? 36 : 10, controller.signal);
      }
    }
  } finally {
    if (activeRequest === controller) {
      activeRequest = null;
      stripEmptyAssistant();
      updateStore((prev) => ({ ...prev, isStreaming: false, isSearching: false }));
    }
  }
}

export function stopAmexoResponse(): void {
  activeRequest?.abort();
}

export function resetAmexoConversation(): void {
  if (activeRequest) {
    activeRequest.abort();
    activeRequest = null;
  }
  updateStore((prev) => ({
    ...prev,
    isStreaming: false,
    isSearching: false,
    copiedId: null,
    messages: [
      {
        id: `amexo-init-${Date.now()}`,
        role: 'assistant',
        text: AMEXO_INITIAL_MESSAGE,
      },
    ],
  }));
}

export async function copyAmexoMessage(id: string, text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    updateStore((prev) => ({ ...prev, copiedId: id }));
    if (copyResetTimer) window.clearTimeout(copyResetTimer);
    copyResetTimer = window.setTimeout(() => {
      copyResetTimer = null;
      updateStore((prev) => (prev.copiedId === id ? { ...prev, copiedId: null } : prev));
    }, 1800);
  } catch {
    // Clipboard access can be blocked in restricted contexts — fail quietly.
  }
}

/* ------------------------------------------------------------------ */
/*  Chat surface                                                       */
/* ------------------------------------------------------------------ */

interface AmexoChatProps {
  variant?: 'panel' | 'compact';
  /** Enables the Ctrl/Cmd + K shortcut that jumps to this chat's input. */
  enableShortcut?: boolean;
  /** Shows starter prompts inline above the input (used in the launcher). */
  showInlineSuggestions?: boolean;
  /** When provided, renders a close button in the chat header. */
  onClose?: () => void;
}

export const AmexoChat: React.FC<AmexoChatProps> = ({
  variant = 'panel',
  enableShortcut = false,
  showInlineSuggestions = false,
  onClose,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const { messages, isStreaming, isSearching, copiedId } = useAmexoStore();

  const [input, setInput] = useState('');
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const isCompact = variant === 'compact';
  const inputId = `amexo-input-${variant}`;

  /* Keep the newest message in view as tokens stream in */
  useEffect(() => {
    const el = logRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, isStreaming]);

  /* Auto-grow the composer as the user types multi-line questions */
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
  }, [input]);

  /* Ctrl / Cmd + K jumps to the section chat input */
  useEffect(() => {
    if (!enableShortcut) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        // If the launcher dialog is open, let it own focus.
        if (document.querySelector('[data-amexo-dialog]')) return;
        event.preventDefault();
        inputRef.current?.focus({ preventScroll: true });
        inputRef.current?.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enableShortcut, prefersReducedMotion]);

  const submitCurrent = () => {
    const value = input;
    if (!value.trim() || isStreaming) return;
    setInput('');
    void sendAmexoMessage(value);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitCurrent();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      if (event.nativeEvent.isComposing) return;
      event.preventDefault();
      submitCurrent();
    }
  };

  const lastMessage = messages[messages.length - 1];
  const showTyping =
    isStreaming &&
    (!lastMessage ||
      lastMessage.role === 'user' ||
      (lastMessage.role === 'assistant' && lastMessage.text === ''));

  const statusLabel = showTyping
    ? isSearching
      ? 'Searching the web…'
      : 'Thinking…'
    : 'AI assistant';

  const suggestionsVisible =
    showInlineSuggestions && messages.length <= 1 && !isStreaming;

  return (
    <div
      className={`flex min-h-0 flex-col overflow-hidden bg-paper-soft text-ink ${
        isCompact
          ? 'h-full flex-1'
          : 'rounded-3xl border border-ink/12 shadow-[0_36px_90px_-46px_rgba(0,0,0,0.75)]'
      }`}
    >
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-ink/10 bg-white px-4 py-3.5 sm:px-5">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="amexo-orb amexo-orb-spin relative flex h-9 w-9 shrink-0 items-center justify-center">
            <Sparkles
              aria-hidden="true"
              className="relative z-10 h-3.5 w-3.5 text-white drop-shadow-[0_1px_3px_rgba(17,16,14,0.55)]"
            />
          </span>
          <div className="min-w-0">
            <div className="font-display text-[13px] leading-tight font-black tracking-[0.07em] text-ink uppercase">
              Amexo
            </div>
            <div
              aria-live="polite"
              className="truncate font-mono-meta text-[9px] leading-relaxed tracking-[0.1em] text-stone uppercase"
            >
              {statusLabel}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={resetAmexoConversation}
            aria-label="Reset conversation"
            data-cursor="pointer"
            className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-paper-soft px-3 py-1.5 font-mono-meta text-[9px] tracking-[0.12em] text-stone uppercase transition-colors duration-200 hover:border-ink hover:text-ink"
          >
            <RotateCcw aria-hidden="true" className="h-3 w-3" />
            <span>Reset</span>
          </button>

          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close AMEXO assistant"
              data-cursor="pointer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/12 bg-paper-soft text-stone transition-colors duration-200 hover:border-ink hover:text-ink"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Message feed */}
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="AMEXO conversation messages"
        className={`chat-scroll flex flex-col gap-4 overflow-y-auto bg-paper-soft px-4 py-5 sm:px-5 ${
          isCompact ? 'min-h-0 flex-1' : 'h-[380px] sm:h-[540px]'
        }`}
      >
        <AnimatePresence initial={false}>
          {messages.map((message) => {
            // Empty assistant placeholders are represented by the typing indicator.
            if (message.role === 'assistant' && !message.text) return null;

            const isUser = message.role === 'user';
            const isIntro = message.id.startsWith('amexo-init');

            return (
              <motion.div
                key={message.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3, ease: EASE_OUT }}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed break-words sm:px-5 sm:text-[15px] ${
                    isUser
                      ? 'max-w-[92%] rounded-br-md bg-ink whitespace-pre-line text-paper sm:max-w-[86%]'
                      : 'max-w-[94%] rounded-bl-md border border-ink/10 bg-white text-ink shadow-[0_12px_28px_-22px_rgba(17,16,14,0.5)] sm:max-w-[92%]'
                  }`}
                >
                  {isUser ? message.text : <MarkdownMessage text={message.text} />}
                </div>

                {!isUser && !isIntro ? (
                  <div className="mt-1.5 flex w-full max-w-[94%] items-center justify-between gap-4 px-1 sm:max-w-[92%]">
                    <span className="inline-flex items-center gap-1.5 font-mono-meta text-[9px] tracking-[0.13em] text-stone uppercase">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          message.mode === 'live' ? 'bg-emerald-500' : 'bg-accent'
                        }`}
                      />
                      Amexo
                    </span>

                    <button
                      type="button"
                      onClick={() => void copyAmexoMessage(message.id, message.text)}
                      aria-label={copiedId === message.id ? 'Response copied' : 'Copy response'}
                      data-cursor="pointer"
                      className="inline-flex items-center gap-1 rounded-full px-1.5 py-1 font-mono-meta text-[9px] tracking-[0.12em] text-stone uppercase transition-colors duration-200 hover:text-accent"
                    >
                      {copiedId === message.id ? (
                        <>
                          <Check aria-hidden="true" className="h-3 w-3 text-accent" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy aria-hidden="true" className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                ) : null}

                {!isUser && message.sources && message.sources.length > 0 ? (
                  <div className="mt-2 flex max-w-[94%] flex-wrap gap-1.5 sm:max-w-[92%]">
                    {message.sources.map((source, sourceIndex) => {
                      let host = '';
                      try {
                        host = new URL(source.url).hostname.replace(/^www\./, '');
                      } catch {
                        host = source.url;
                      }
                      return (
                        <a
                          key={`${source.url}-${sourceIndex}`}
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          data-cursor="pointer"
                          className="inline-flex max-w-[220px] items-center rounded-full border border-ink/12 bg-paper-soft px-2.5 py-1 font-mono-meta text-[9px] tracking-[0.04em] text-ink/65 transition-colors duration-200 hover:border-accent hover:text-accent"
                        >
                          <span className="truncate">{source.title || host}</span>
                        </a>
                      );
                    })}
                  </div>
                ) : null}

                {!isUser && message.relatedPrompts && message.relatedPrompts.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {message.relatedPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        disabled={isStreaming}
                        onClick={() => void sendAmexoMessage(prompt)}
                        data-cursor="pointer"
                        className="rounded-full border border-ink/15 bg-paper-soft px-3 py-1.5 font-mono-meta text-[9px] tracking-[0.06em] text-ink/70 uppercase transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-white disabled:opacity-40"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                ) : null}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Typing indicator */}
        <AnimatePresence initial={false}>
          {showTyping ? (
            <motion.div
              key="typing"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className="flex items-start gap-2.5"
            >
              <span aria-hidden="true" className="amexo-orb amexo-orb-spin relative h-7 w-7 shrink-0" />
              <div
                role="status"
                aria-label={isSearching ? 'AMEXO is searching the web' : 'AMEXO is typing'}
                className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-ink/10 bg-white px-4 py-3.5 shadow-xs"
              >
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-accent" />
                <span
                  className="typing-dot h-1.5 w-1.5 rounded-full bg-ink/40"
                  style={{ animationDelay: '0.18s' }}
                />
                <span
                  className="typing-dot h-1.5 w-1.5 rounded-full bg-ink/40"
                  style={{ animationDelay: '0.36s' }}
                />
                {isSearching ? (
                  <span className="ml-1.5 font-mono-meta text-[9px] tracking-[0.1em] text-stone uppercase">
                    Searching the web…
                  </span>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Inline starter prompts (launcher only) */}
      {suggestionsVisible ? (
        <div className="flex shrink-0 flex-wrap gap-1.5 border-t border-ink/10 bg-white px-4 pt-3 pb-1 sm:px-5">
          {AMEXO_SUGGESTED_QUESTIONS.slice(0, 4).map((question) => (
            <button
              key={question}
              type="button"
              data-cursor="pointer"
              onClick={() => void sendAmexoMessage(question)}
              className="rounded-full border border-ink/12 bg-paper-soft px-2.5 py-1.5 font-mono-meta text-[9px] tracking-[0.05em] text-ink/70 uppercase transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-white"
            >
              {question}
            </button>
          ))}
        </div>
      ) : null}

      {/* Composer */}
      <form
        onSubmit={handleSubmit}
        className={`flex shrink-0 items-end gap-2.5 bg-white px-3.5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-4 sm:pb-3 ${
          suggestionsVisible ? '' : 'border-t border-ink/10'
        }`}
      >
        <label htmlFor={inputId} className="sr-only">
          Ask AMEXO a question
        </label>
        <textarea
          id={inputId}
          ref={inputRef}
          value={input}
          rows={1}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask me anything…"
          autoComplete="off"
          enterKeyHint="send"
          className="max-h-32 min-w-0 flex-1 resize-none overflow-y-auto rounded-2xl border border-ink/12 bg-paper-soft px-4 py-2.5 text-base leading-relaxed text-ink transition-[border-color,box-shadow] duration-200 placeholder:text-stone/70 focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none sm:text-[15px]"
        />

        {isStreaming ? (
          <button
            type="button"
            onClick={stopAmexoResponse}
            aria-label="Stop response"
            data-cursor="pointer"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors duration-200 hover:bg-ink"
          >
            <Square aria-hidden="true" className="h-3.5 w-3.5 fill-current" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!input.trim()}
            aria-label="Send message"
            data-cursor="pointer"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors duration-200 hover:bg-accent disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-ink"
          >
            <ArrowUp aria-hidden="true" className="h-4 w-4" />
          </button>
        )}
      </form>
    </div>
  );
};
