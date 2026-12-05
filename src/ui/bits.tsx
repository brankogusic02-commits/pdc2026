import type { ReactNode } from 'react';

/** Section header: mono number + condensed title, set on a hairline rule. */
export function SectionHead({
  num,
  title,
  lead,
  dark,
  as: Tag = 'h2',
}: {
  num?: string;
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
  as?: 'h1' | 'h2';
}) {
  return (
    <div className={`grid gap-6 border-t pt-5 md:grid-cols-12 ${dark ? 'border-line-dark' : 'border-ink'}`}>
      <div className={`label md:col-span-2 ${dark ? 'text-ink-soft' : 'text-ink-mute'}`}>{num ? `${num} /` : ''}</div>
      <div className="md:col-span-10">
        <Tag className={`display text-[2.6rem] sm:text-6xl lg:text-7xl ${dark ? 'text-paper-light' : 'text-ink'}`}>{title}</Tag>
        {lead && (
          <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? 'text-paper-3' : 'text-ink-3'}`}>{lead}</p>
        )}
      </div>
    </div>
  );
}

/** FAQ using native details/summary: works without JavaScript and in prerendered HTML. */
export function FaqList({ items, dark }: { items: { question: string; answer: string }[]; dark?: boolean }) {
  return (
    <div className={`divide-y border-y ${dark ? 'divide-line-dark border-line-dark' : 'divide-line border-line'}`}>
      {items.map((q) => (
        <details key={q.question} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            <span>{q.question}</span>
            <span aria-hidden className="mt-1 font-mono text-xl leading-none transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className={`max-w-3xl pb-6 leading-relaxed ${dark ? 'text-paper-3' : 'text-ink-3'}`}>{q.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function Arrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export function PhoneIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WaIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}
