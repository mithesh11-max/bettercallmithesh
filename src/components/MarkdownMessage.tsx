import React, { memo, useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Lightweight, dependency-free Markdown renderer for AMEXO replies.  */
/*  Builds real React elements (never raw HTML), so model output can    */
/*  never inject markup or scripts into the page.                       */
/* ------------------------------------------------------------------ */

const INLINE_PATTERN =
  /(`+)([^`]*?)\1|\*\*\*([\s\S]+?)\*\*\*|\*\*([\s\S]+?)\*\*|__([\s\S]+?)__|\*(?!\s)([^*\n]+?)(?<!\s)\*|(?<![\w])_(?!\s)([^_\n]+?)(?<!\s)_(?![\w])|~~([\s\S]+?)~~|\[([^\]\n]+)\]\(([^)\s]+)\)|<?(https?:\/\/[^\s<>"']+)>?/;

const FENCE_OPEN = /^\s{0,3}(`{3,}|~{3,})\s*([\w.+#-]*)\s*$/;
const HEADING_RE = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/;
const HR_RE = /^\s{0,3}([-*_])(?:\s*\1){2,}\s*$/;
const QUOTE_RE = /^\s{0,3}>\s?/;
const LIST_RE = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;

function safeHref(raw: string): string | null {
  const trimmed = raw.trim();
  return /^(https?:\/\/|mailto:|tel:)/i.test(trimmed) ? trimmed : null;
}

function splitTableRow(line: string): string[] {
  let row = line.trim();
  if (row.startsWith('|')) row = row.slice(1);
  if (row.endsWith('|')) row = row.slice(0, -1);
  return row.split('|').map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const cells = splitTableRow(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{2,}:?$/.test(cell));
}

function isFenceClose(line: string, marker: string): boolean {
  const trimmed = line.trim();
  return trimmed.length >= marker.length && trimmed === marker[0].repeat(trimmed.length);
}

function startsBlock(lines: string[], index: number): boolean {
  const line = lines[index];
  if (!line || !line.trim()) return true;
  if (FENCE_OPEN.test(line)) return true;
  if (HEADING_RE.test(line)) return true;
  if (HR_RE.test(line)) return true;
  if (QUOTE_RE.test(line)) return true;
  if (LIST_RE.test(line)) return true;
  if (line.includes('|') && index + 1 < lines.length && isTableSeparator(lines[index + 1])) return true;
  return false;
}

/* ----------------------------- inline ----------------------------- */

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const regex = new RegExp(INLINE_PATTERN.source, 'g');
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match[0].length === 0) {
      regex.lastIndex += 1;
      continue;
    }
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    const key = `${keyPrefix}-i${index++}`;

    if (match[1] !== undefined) {
      nodes.push(
        <code
          key={key}
          className="rounded-md border border-ink/10 bg-ink/[0.06] px-1.5 py-0.5 font-mono-meta text-[0.82em] text-ink"
        >
          {match[2]}
        </code>
      );
    } else if (match[3] !== undefined) {
      nodes.push(
        <strong key={key} className="font-bold text-ink">
          <em>{renderInline(match[3], key)}</em>
        </strong>
      );
    } else if (match[4] !== undefined) {
      nodes.push(
        <strong key={key} className="font-bold text-ink">
          {renderInline(match[4], key)}
        </strong>
      );
    } else if (match[5] !== undefined) {
      nodes.push(
        <strong key={key} className="font-bold text-ink">
          {renderInline(match[5], key)}
        </strong>
      );
    } else if (match[6] !== undefined) {
      nodes.push(<em key={key}>{renderInline(match[6], key)}</em>);
    } else if (match[7] !== undefined) {
      nodes.push(<em key={key}>{renderInline(match[7], key)}</em>);
    } else if (match[8] !== undefined) {
      nodes.push(
        <del key={key} className="opacity-70">
          {renderInline(match[8], key)}
        </del>
      );
    } else if (match[9] !== undefined && match[10] !== undefined) {
      const label = renderInline(match[9], key);
      const href = safeHref(match[10]);
      nodes.push(
        href ? (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="font-medium text-accent underline decoration-accent/35 underline-offset-2 transition-colors hover:decoration-accent"
          >
            {label}
          </a>
        ) : (
          <span key={key}>{label}</span>
        )
      );
    } else if (match[11] !== undefined) {
      let rawUrl = match[11];
      let trailing = '';
      while (/[.,;:!?)\]]$/.test(rawUrl)) {
        trailing = rawUrl.slice(-1) + trailing;
        rawUrl = rawUrl.slice(0, -1);
      }
      const href = safeHref(rawUrl);
      nodes.push(
        href ? (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="break-all font-medium text-accent underline decoration-accent/35 underline-offset-2 transition-colors hover:decoration-accent"
          >
            {rawUrl}
          </a>
        ) : (
          rawUrl
        )
      );
      if (trailing) nodes.push(trailing);
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

/* ----------------------------- blocks ----------------------------- */

const CodeBlock: React.FC<{ lang: string; code: string }> = ({ lang, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — fail quietly */
    }
  };

  return (
    <div className="my-3 overflow-hidden rounded-xl border border-ink/15 bg-[#161512] text-[#F3EFE7] first:mt-0 last:mb-0">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3.5 py-1.5">
        <span className="font-mono-meta text-[9px] tracking-[0.14em] text-paper/50 uppercase">
          {lang || 'code'}
        </span>
        <button
          type="button"
          onClick={() => void handleCopy()}
          aria-label={copied ? 'Code copied' : 'Copy code'}
          data-cursor="pointer"
          className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 font-mono-meta text-[9px] tracking-[0.1em] text-paper/60 uppercase transition-colors duration-200 hover:text-accent"
        >
          {copied ? (
            <Check aria-hidden="true" className="h-3 w-3 text-accent" />
          ) : (
            <Copy aria-hidden="true" className="h-3 w-3" />
          )}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5 text-xs leading-[1.7] sm:text-[12.5px]">
        <code className="font-mono-meta whitespace-pre">{code}</code>
      </pre>
    </div>
  );
};

function parseBlocks(text: string, keyPrefix: string): React.ReactNode[] {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let blockIndex = 0;
  const nextKey = () => `${keyPrefix}-b${blockIndex++}`;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    /* Fenced code block */
    const fence = line.match(FENCE_OPEN);
    if (fence) {
      const marker = fence[1];
      const lang = fence[2] || '';
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !isFenceClose(lines[i], marker)) {
        codeLines.push(lines[i]);
        i += 1;
      }
      if (i < lines.length) i += 1;
      blocks.push(<CodeBlock key={nextKey()} lang={lang} code={codeLines.join('\n')} />);
      continue;
    }

    /* Heading */
    const heading = line.match(HEADING_RE);
    if (heading) {
      const key = nextKey();
      const level = heading[1].length;
      const sizeClass =
        level <= 2 ? 'text-[15px] sm:text-base' : level === 3 ? 'text-[14.5px]' : 'text-sm';
      blocks.push(
        <div
          key={key}
          className={`mt-4 mb-1.5 font-display leading-snug font-bold tracking-[-0.01em] text-ink first:mt-0 ${sizeClass}`}
        >
          {renderInline(heading[2], key)}
        </div>
      );
      i += 1;
      continue;
    }

    /* Horizontal rule */
    if (HR_RE.test(line)) {
      blocks.push(<hr key={nextKey()} className="my-4 border-ink/10" />);
      i += 1;
      continue;
    }

    /* Table */
    if (line.includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const key = nextKey();
      const header = splitTableRow(line);
      const aligns = splitTableRow(lines[i + 1]).map((cell) =>
        cell.startsWith(':') && cell.endsWith(':')
          ? 'center'
          : cell.endsWith(':')
            ? 'right'
            : 'left'
      );
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      blocks.push(
        <div key={key} className="my-3 overflow-x-auto rounded-xl border border-ink/10">
          <table className="w-full border-collapse text-left text-[13px] leading-relaxed">
            <thead className="bg-ink/[0.04]">
              <tr>
                {header.map((cell, columnIndex) => (
                  <th
                    key={columnIndex}
                    className="border-b border-ink/10 px-3 py-2 font-semibold text-ink"
                    style={{ textAlign: aligns[columnIndex] ?? 'left' }}
                  >
                    {renderInline(cell, `${key}-th${columnIndex}`)}
                  </th>
                ))}
              </tr>
            </thead>
            {rows.length > 0 ? (
              <tbody>
                {rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b border-ink/8 last:border-b-0">
                    {header.map((_, columnIndex) => (
                      <td
                        key={columnIndex}
                        className="px-3 py-2 align-top text-ink/85"
                        style={{ textAlign: aligns[columnIndex] ?? 'left' }}
                      >
                        {renderInline(row[columnIndex] ?? '', `${key}-td${rowIndex}-${columnIndex}`)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ) : null}
          </table>
        </div>
      );
      continue;
    }

    /* Blockquote */
    if (QUOTE_RE.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && QUOTE_RE.test(lines[i])) {
        quoteLines.push(lines[i].replace(QUOTE_RE, ''));
        i += 1;
      }
      const key = nextKey();
      if (quoteLines.some((quoteLine) => quoteLine.trim())) {
        blocks.push(
          <blockquote key={key} className="my-3 border-l-2 border-accent/70 pl-3 text-ink/75 italic">
            {parseBlocks(quoteLines.join('\n'), key)}
          </blockquote>
        );
      }
      continue;
    }

    /* Lists (with nested content via indentation) */
    const listStart = line.match(LIST_RE);
    if (listStart) {
      const baseIndent = listStart[1].length;
      const ordered = /^\d/.test(listStart[2]);
      const startNumber = ordered ? parseInt(listStart[2], 10) || 1 : 1;
      const items: { text: string; extra: string[] }[] = [];
      let j = i;

      while (j < lines.length) {
        const current = lines[j];
        const marker = current.match(LIST_RE);

        if (marker) {
          const indent = marker[1].length;
          if (indent < baseIndent) break;
          if (indent <= baseIndent + 1) {
            items.push({ text: marker[3], extra: [] });
            j += 1;
            continue;
          }
          if (items.length) {
            const strip = Math.min(indent, baseIndent + 2);
            items[items.length - 1].extra.push(current.slice(strip));
            j += 1;
            continue;
          }
          break;
        }

        if (!items.length) break;

        if (!current.trim()) {
          let k = j + 1;
          while (k < lines.length && !lines[k].trim()) k += 1;
          if (k >= lines.length) break;
          const nextIndent = (lines[k].match(/^(\s*)/)?.[1] ?? '').length;
          const nextIsItem = LIST_RE.test(lines[k]);
          if (nextIndent > baseIndent) {
            items[items.length - 1].extra.push('');
            j = k;
            continue;
          }
          if (nextIsItem && nextIndent >= baseIndent) {
            j = k;
            continue;
          }
          break;
        }

        const indent = (current.match(/^(\s*)/)?.[1] ?? '').length;
        if (indent > baseIndent) {
          const strip = Math.min(indent, baseIndent + 2);
          items[items.length - 1].extra.push(current.slice(strip));
          j += 1;
          continue;
        }

        if (!startsBlock(lines, j)) {
          items[items.length - 1].extra.push(current.trim());
          j += 1;
          continue;
        }

        break;
      }

      const listKey = nextKey();
      const listClass = `my-2.5 list-outside space-y-1.5 pl-5 leading-[1.75] marker:font-semibold marker:text-accent/80 ${
        ordered ? 'list-decimal' : 'list-disc'
      }`;

      blocks.push(
        ordered ? (
          <ol key={listKey} start={startNumber} className={listClass}>
            {items.map((item, itemIndex) => {
              const itemKey = `${listKey}-li${itemIndex}`;
              const extra = item.extra.join('\n').trim();
              return (
                <li key={itemKey} className="pl-0.5">
                  {renderInline(item.text, itemKey)}
                  {extra ? <div className="mt-1">{parseBlocks(extra, itemKey)}</div> : null}
                </li>
              );
            })}
          </ol>
        ) : (
          <ul key={listKey} className={listClass}>
            {items.map((item, itemIndex) => {
              const itemKey = `${listKey}-li${itemIndex}`;
              const extra = item.extra.join('\n').trim();
              return (
                <li key={itemKey} className="pl-0.5">
                  {renderInline(item.text, itemKey)}
                  {extra ? <div className="mt-1">{parseBlocks(extra, itemKey)}</div> : null}
                </li>
              );
            })}
          </ul>
        )
      );
      i = j;
      continue;
    }

    /* Paragraph */
    const paragraphLines: string[] = [];
    while (i < lines.length && !startsBlock(lines, i)) {
      paragraphLines.push(lines[i].trim());
      i += 1;
    }
    if (!paragraphLines.length) {
      // Defensive: never loop forever on an unexpected line shape.
      i += 1;
      continue;
    }
    const paragraphKey = nextKey();
    blocks.push(
      <p key={paragraphKey} className="my-2 leading-[1.75] first:mt-0 last:mb-0">
        {paragraphLines.map((paragraphLine, lineIndex) => (
          <React.Fragment key={lineIndex}>
            {lineIndex > 0 ? <br /> : null}
            {renderInline(paragraphLine, `${paragraphKey}-l${lineIndex}`)}
          </React.Fragment>
        ))}
      </p>
    );
  }

  return blocks;
}

/* ----------------------------- export ----------------------------- */

interface MarkdownMessageProps {
  text: string;
}

const MarkdownMessageComponent: React.FC<MarkdownMessageProps> = ({ text }) => {
  const content = useMemo(() => parseBlocks(text, 'md'), [text]);
  return <div className="break-words">{content}</div>;
};

export const MarkdownMessage = memo(MarkdownMessageComponent);
export default MarkdownMessage;
