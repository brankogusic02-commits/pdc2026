import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n';
import { homeCopy } from '../content/home';
import { SITE } from '../site';
import { trackLead } from '../lib/track';

type State = 'idle' | 'sending' | 'ok' | 'err' | 'big';

/**
 * Enquiry form handled by Netlify Forms (detected in the prerendered HTML).
 * Submissions appear in Netlify > Forms > "upit" and can be forwarded by e-mail.
 */
/** Index into form.serviceOptions: 0 cutting, 1 drilling, 2 opening, 3 grinding, 4 selective demolition, 5 other. */
export function serviceIndexFor(path: string): number | undefined {
  if (/brusenje|poliranje/.test(path)) return 3;
  if (/otvor|okna/.test(path)) return 2;
  if (/busenje/.test(path)) return 1;
  if (/rusenje/.test(path)) return 4;
  if (/rezanje/.test(path)) return 0;
  return undefined;
}

export function QuoteForm({ source, dark, service }: { source: string; dark?: boolean; service?: number }) {
  const { language } = useLanguage();
  const f = homeCopy[language].form;
  const [state, setState] = useState<State>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const bytes = [...form.querySelectorAll<HTMLInputElement>('input[type=file]')]
      .flatMap((i) => [...(i.files ?? [])])
      .reduce((sum, f) => sum + f.size, 0);
    if (bytes > 8 * 1024 * 1024) {
      setState('big');
      return;
    }
    setState('sending');
    try {
      const res = await fetch('/', { method: 'POST', body: new FormData(form) });
      if (!res.ok) throw new Error(String(res.status));
      setState('ok');
      trackLead('lead', { form_source: source });
      form.reset();
    } catch {
      setState('err');
    }
  }

  const labelCls = `mb-1.5 block font-cond text-[18px] font-semibold leading-tight ${dark ? 'text-white' : 'text-ink'}`;
  const req = (
    <span className={dark ? 'text-signal' : 'text-crvena'} title={f.required}>
      {' '}*<span className="sr-only"> ({f.required})</span>
    </span>
  );
  const fileCls = `block w-full text-[15px] file:mr-4 file:rounded-tag file:border-0 file:bg-plava file:px-4 file:py-2.5 file:font-cond file:text-[17px] file:font-semibold file:text-white ${dark ? 'text-plava-pale' : 'text-ink-3'}`;

  if (state === 'ok') {
    return (
      <div className="flex items-start gap-4 rounded-plate bg-zelena p-5 text-xl font-semibold text-white" role="status">
        <svg viewBox="0 0 48 48" className="h-11 w-11 shrink-0" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#fff" /><path d="M13 24.5l7.5 7.5L35.5 16.5" fill="none" stroke="#1B7448" strokeWidth="4.5" /></svg>
        <span>{f.ok}</span>
      </div>
    );
  }

  return (
    <form
      name="upit"
      method="POST"
      data-netlify="true"
      netlify-honeypot="company"
      encType="multipart/form-data"
      onSubmit={onSubmit}
      className="grid gap-5 sm:grid-cols-2"
    >
      <input type="hidden" name="form-name" value="upit" />
      <input type="hidden" name="izvor" value={source} />
      <p className="hidden">
        <label>
          Ne ispunjavati <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <div>
        <label htmlFor={`n-${source}`} className={labelCls}>{f.name}{req}</label>
        <input id={`n-${source}`} name="ime" required autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor={`p-${source}`} className={labelCls}>{f.phone}{req}</label>
        <input id={`p-${source}`} name="telefon" type="tel" required autoComplete="tel" inputMode="tel" className="field" />
      </div>
      <div>
        <label htmlFor={`e-${source}`} className={labelCls}>{f.email}{req}</label>
        <input id={`e-${source}`} name="email" type="email" required autoComplete="email" inputMode="email" className="field" />
      </div>
      <div>
        <label htmlFor={`l-${source}`} className={labelCls}>{f.location}</label>
        <input id={`l-${source}`} name="mjesto" className="field" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`s-${source}`} className={labelCls}>{f.service}</label>
        <select key={language} id={`s-${source}`} name="usluga" className="field" defaultValue={service === undefined ? '' : f.serviceOptions[service]}>
          {service === undefined && <option value="">{f.servicePick}</option>}
          {f.serviceOptions.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`m-${source}`} className={labelCls}>{service === 3 ? f.messageGrinding : f.message}</label>
        <textarea id={`m-${source}`} name="poruka" rows={4} className="field resize-y" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`f-${source}`} className={labelCls}>{f.photo}</label>
        <div className="grid gap-3">
          <input id={`f-${source}`} name="fotografija" type="file" accept="image/*" className={fileCls} />
          <input name="fotografija2" type="file" accept="image/*" aria-label={`${f.photo} 2`} className={fileCls} />
          <input name="fotografija3" type="file" accept="image/*" aria-label={`${f.photo} 3`} className={fileCls} />
        </div>
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className={`text-[15px] leading-snug ${dark ? 'text-plava-pale' : 'text-ink-mute'}`}>
          <span aria-hidden="true"><span className="text-crvena">*</span> {f.required}. </span>
          {f.privacy}{' '}
          <Link to="/privatnost" className="link-u">{f.privacyLink}</Link>
        </p>
        <button type="submit" className="btn-ink min-w-[220px] shrink-0" disabled={state === 'sending'}>
          {state === 'sending' ? f.sending : f.submit}
        </button>
      </div>
      {state === 'big' && (
        <p className="text-base font-semibold text-crvena sm:col-span-2" role="alert">
          {f.tooBig} <a href={SITE.whatsapp} target="_blank" rel="noopener" className="underline">WhatsApp</a>
        </p>
      )}
      {state === 'err' && (
        <p className="text-base font-semibold text-crvena sm:col-span-2" role="alert">
          {f.err} <a href={`tel:${SITE.phone}`} className="underline">{SITE.phoneDisplay}</a>
        </p>
      )}
    </form>
  );
}
