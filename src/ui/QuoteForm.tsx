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
  if (/brusenje|poliranje|superfloor/.test(path)) return 3;
  if (/rezanje-i-busenje/.test(path)) return undefined;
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

  const labelCls = 'mb-2 block text-[0.9375rem] font-semibold text-fg-2';
  void dark;
  const req = (
    <span className="text-mark" title={f.required}>
      {' '}*<span className="sr-only"> ({f.required})</span>
    </span>
  );
  const fileCls = 'block w-full text-[0.9375rem] text-fg-2 file:mr-4 file:min-h-[44px] file:cursor-pointer file:border-0 file:bg-hall-edge file:px-4 file:py-2.5 file:font-semibold file:text-slab-light';

  if (state === 'ok') {
    return (
      <div className="border-l-4 border-signal bg-hall p-6 text-lg text-slab-light" role="status">
        {f.ok}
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
        <p className="text-[0.9375rem] text-fg-3">
          <span aria-hidden="true">* {f.required}. </span>
          {f.privacy}{' '}
          <Link to="/privatnost" className="underline underline-offset-2">{f.privacyLink}</Link>
        </p>
        <button type="submit" className="btn-solid min-w-[220px]" disabled={state === 'sending'}>
          {state === 'sending' ? f.sending : f.submit}
        </button>
      </div>
      {state === 'big' && (
        <p className="text-[0.9375rem] font-semibold text-red-800 sm:col-span-2" role="alert">
          {f.tooBig} <a href={SITE.whatsapp} target="_blank" rel="noopener" className="underline">WhatsApp</a>
        </p>
      )}
      {state === 'err' && (
        <p className="text-[0.9375rem] font-semibold text-red-800 sm:col-span-2" role="alert">
          {f.err} <a href={`tel:${SITE.phone}`} className="underline">{SITE.phoneDisplay}</a>
        </p>
      )}
    </form>
  );
}
