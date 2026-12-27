import { useState } from 'react';
import { Check, Copy, Mail, Send, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { personal } from '../../data/personal';
import { SectionHeading } from '../common/SectionHeading';
import { SocialLinks } from '../ui/SocialLinks';
import { Button } from '../ui/Button';
import { TiltStage3D } from '../ui/TiltStage3D';
import { DepthLayer } from '../animations/DepthElement';
import { ContactIllustration } from '../illustrations/ContactIllustration';
import { playTypeKey, playSuccessChime, playClickPop } from '../../utils/sfx';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ state: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  const emailDisplay = personal.contactEmail.isConfigured
    ? personal.contactEmail.value
    : personal.contactEmail.placeholder;

  const handleCopyEmail = async () => {
    if (!personal.contactEmail.isConfigured) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
      return;
    }
    try {
      await navigator.clipboard.writeText(personal.contactEmail.value);
      playSuccessChime();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.state === 'loading') return;
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ state: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }
    setStatus({ state: 'loading', text: 'Sending…' });
    try {
      const configuredBase =
        import.meta.env.VITE_API_BASE_URL ||
        import.meta.env.VITE_API_URL ||
        (import.meta.env.PROD ? 'https://personal-portfolio-backend-brown.vercel.app' : '');
      const apiBase = configuredBase.trim().replace(/\/+$/, '');
      const response = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim() || 'Portfolio Inquiry',
          message: form.message.trim(),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const fallbackMsg =
          response.status === 503
            ? 'Email service is not configured yet on the backend.'
            : response.status === 404
            ? 'Contact endpoint not found. Check backend URL configuration.'
            : 'Could not send message. Please try again.';
        setStatus({ state: 'error', text: data.detail || fallbackMsg });
        return;
      }
      setForm(INITIAL_FORM);
      playSuccessChime();
      setStatus({ state: 'success', text: data.message || 'Sent!' });
    } catch {
      setStatus({
        state: 'error',
        text: import.meta.env.PROD
          ? 'Could not reach the contact server. Please try again shortly.'
          : 'Backend unreachable. Start FastAPI via start.bat.',
      });
    }
  };

  return (
    <section id="contact" className="relative bg-ivory">
      <div className="chapter-shell">
        <SectionHeading
          title="Have something interesting in mind?"
          underlineColor="#A65E4F"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <DepthLayer mode="splitLeft" offset={32} className="lg:col-span-5">
            <div className="flex h-full flex-col gap-5">
            <TiltStage3D maxTilt={6}>
            <div className="paper-card sketch-plate p-6">
              <ContactIllustration />
              <p className="mt-2 text-center font-serif italic text-base text-[#3D3935]">
                &ldquo;{personal.closingStatement}&rdquo;
              </p>
            </div>
            </TiltStage3D>

            <div className="paper-card-soft bg-linen/80 p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-[1.75px] border-ink bg-paper px-3.5 py-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-ink break-all">
                  <Mail className="h-4 w-4 shrink-0 text-terracotta" />
                  {emailDisplay}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playClickPop();
                    handleCopyEmail();
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border-[1.5px] border-ink bg-mustard/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase text-[#1A1815]"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? (personal.contactEmail.isConfigured ? 'Copied' : 'Editable') : 'Copy'}
                </button>
              </div>
              <SocialLinks />
            </div>
            </div>
          </DepthLayer>

          <DepthLayer mode="splitRight" offset={32} className="lg:col-span-7">
            <div className="paper-card h-full bg-paper p-6 sm:p-9 relative">
              <div className="tape-strip -top-3 right-12 rotate-[4deg]" aria-hidden="true" />
              <div className="mb-5 flex items-center justify-between gap-2">
                <h3 className="font-serif text-3xl font-semibold text-ink">Write a note</h3>
                <span className="rounded-full border border-ink/40 bg-linen px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-charcoal">
                  FastAPI · SMTP
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    aria-label="Your name"
                    value={form.name}
                    onKeyDown={(e) => !e.ctrlKey && !e.metaKey && playTypeKey(e.key)}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Your name *"
                    className="w-full rounded-xl border-[1.75px] border-ink bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted/75 focus:bg-paper"
                  />
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    aria-label="Your email"
                    value={form.email}
                    onKeyDown={(e) => !e.ctrlKey && !e.metaKey && playTypeKey(e.key)}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@example.com *"
                    className="w-full rounded-xl border-[1.75px] border-ink bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted/75 focus:bg-paper"
                  />
                </div>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  aria-label="Subject"
                  value={form.subject}
                  onKeyDown={(e) => !e.ctrlKey && !e.metaKey && playTypeKey(e.key)}
                  onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                  placeholder="Subject"
                  className="w-full rounded-xl border-[1.75px] border-ink bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted/75 focus:bg-paper"
                />
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  aria-label="Your message"
                  value={form.message}
                  onKeyDown={(e) => !e.ctrlKey && !e.metaKey && playTypeKey(e.key)}
                  onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="What are you building or exploring? *"
                  className="w-full resize-y rounded-xl border-[1.75px] border-ink bg-ivory px-4 py-3 text-sm text-ink placeholder:text-muted/75 focus:bg-paper"
                />

                {status.state !== 'idle' && (
                  <div
                    role="status"
                    className={`flex items-center gap-2 rounded-xl border-[1.75px] border-ink px-3.5 py-2.5 text-xs ${
                      status.state === 'success'
                        ? 'bg-sage/35'
                        : status.state === 'error'
                        ? 'bg-terracotta/20'
                        : 'bg-mustard/35'
                    }`}
                  >
                    {status.state === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                    {status.state === 'error' && <AlertCircle className="h-4 w-4 shrink-0 text-terracotta" />}
                    {status.state === 'loading' && <Loader2 className="h-4 w-4 shrink-0 animate-spin" />}
                    <span>{status.text}</span>
                  </div>
                )}

                <Button type="submit" disabled={status.state === 'loading'}>
                  {status.state === 'loading' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  {status.state === 'loading' ? 'Sending…' : 'Send Message'}
                </Button>
              </form>
            </div>
          </DepthLayer>
        </div>
      </div>
    </section>
  );
}
