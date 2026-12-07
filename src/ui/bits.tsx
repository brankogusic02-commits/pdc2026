import type { ReactNode } from 'react';
import { Sign, type SignKind } from './Signs';
import { useLanguage } from '../i18n';
import { homeCopy } from '../content/home';

/** Section header: sign lettering, optionally with the pictogram that names the subject. */
export function SectionHead({
  title,
  lead,
  dark,
  sign,
  as: Tag = 'h2',
}: {
  /** Kept for callers that pass a section number; not shown. */
  num?: string;
  title: ReactNode;
  lead?: ReactNode;
  dark?: boolean;
  sign?: SignKind;
  as?: 'h1' | 'h2';
}) {
  return (
    <div className="max-w-4xl">
      <div className="flex items-start gap-4 sm:gap-5">
        {sign && <Sign kind={sign} invert={dark} className="mt-0.5 h-12 w-12 sm:h-16 sm:w-16" />}
        <Tag className={`display text-[2.5rem] sm:text-6xl lg:text-[4.25rem] ${dark ? 'text-white' : 'text-ink'}`}>{title}</Tag>
      </div>
      {lead && <p className={`mt-5 max-w-[42rem] text-lg leading-relaxed sm:text-xl ${dark ? 'text-plava-pale' : 'text-ink-3'}`}>{lead}</p>}
    </div>
  );
}

/** FAQ using native details/summary: works without JavaScript and in prerendered HTML. */
export function FaqList({ items, dark }: { items: { question: string; answer: string }[]; dark?: boolean }) {
  return (
    <div className={`border-b-2 ${dark ? 'border-white' : 'border-ink'}`}>
      {items.map((q) => (
        <details key={q.question} className={`group border-t-2 ${dark ? 'border-white' : 'border-ink'}`}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-4 font-cond text-[22px] font-bold leading-tight sm:text-2xl [&::-webkit-details-marker]:hidden">
            <span>{q.question}</span>
            <svg viewBox="0 0 24 24" className={`h-6 w-6 shrink-0 ${dark ? 'text-white' : 'text-plava'}`} aria-hidden="true" stroke="currentColor" strokeWidth="3.5">
              <path d="M3 12h18" />
              <path d="M12 3v18" className="group-open:hidden" />
            </svg>
          </summary>
          <p className={`max-w-[44rem] pb-6 text-lg leading-relaxed ${dark ? 'text-plava-pale' : 'text-ink-3'}`}>{q.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** FAQ section body: heading on the left, questions on the right, so the section fills the same width as the others. */
export function FaqBlock({ title, items }: { title: string; items: { question: string; answer: string }[] }) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-4">
        <SectionHead title={title} />
      </div>
      <div className="lg:col-span-8">
        <FaqList items={items} />
      </div>
    </div>
  );
}

/** One of the two real Google reviews, quoted word for word. Reviews stay in Croatian. */
export function Review({ review, big }: { review: { name: string; stars: number; text: string }; big?: boolean }) {
  const { language } = useLanguage();
  const source = homeCopy[language].contact.reviewSource;
  return (
    <figure className="flex h-full flex-col rounded-plate bg-white px-5 py-4 text-ink sm:px-6 sm:py-5">
      <p className="flex gap-0.5 text-ink" aria-label={`${review.stars}/5`}>
        {Array.from({ length: review.stars }, (_, i) => (
          <svg key={i} viewBox="0 0 20 20" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L10 14.9l-5.3 2.8 1.1-5.9L1.5 7.7l5.9-.8Z" /></svg>
        ))}
      </p>
      <blockquote lang="hr" className={`mt-2 leading-relaxed ${big ? 'text-lg sm:text-xl' : 'text-lg'}`}>„{review.text}“</blockquote>
      <figcaption className="mt-auto pt-3 text-base text-ink-3">
        <strong className="font-semibold text-ink">{review.name}</strong>, {source}
      </figcaption>
    </figure>
  );
}

export function PhoneIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M5 3h4.3l2 5-2.6 1.6a11 11 0 0 0 5.7 5.7L16 12.7l5 2V19a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function WaIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3Z" />
    </svg>
  );
}
