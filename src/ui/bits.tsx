import type { ReactNode } from 'react';

/** Section header: wide title on the left, the lead set beside it on large screens. */
export function SectionHead({
  title,
  lead,
  as: Tag = 'h2',
}: {
  num?: string;
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
  as?: 'h1' | 'h2';
}) {
  return (
    <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12 lg:items-start">
      <Tag className={`display text-[1.75rem] sm:text-4xl lg:text-[2.75rem] ${lead ? 'lg:col-span-6' : 'lg:col-span-9'}`}>{title}</Tag>
      {lead && <p className="max-w-2xl text-fg-2 lg:col-span-6 lg:pt-2">{lead}</p>}
    </div>
  );
}

/** FAQ using native details/summary: works without JavaScript and in prerendered HTML. */
export function FaqList({ items }: { items: { question: string; answer: string }[]; dark?: boolean }) {
  return (
    <div className="border-b border-rule">
      {items.map((q) => (
        <details key={q.question} className="group border-t border-rule">
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold leading-snug [&::-webkit-details-marker]:hidden">
            <span>{q.question}</span>
            <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-mark transition-transform duration-200 group-open:rotate-45" fill="none" aria-hidden>
              <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="2" />
            </svg>
          </summary>
          <p className="max-w-3xl pb-6 text-fg-2">{q.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Small chevron that marks a row as a link. */
export function Arrow({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M5.5 2.5 11 8l-5.5 5.5" stroke="currentColor" strokeWidth="1.8" />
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
