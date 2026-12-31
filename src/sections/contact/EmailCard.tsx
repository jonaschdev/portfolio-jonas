import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {type CSSProperties, type FormEvent, useRef, useState} from 'react';
import {
  ArrowUpRightIcon,
  CheckIcon,
  ChevronLeftIcon,
  CopyIcon,
  DownloadIcon,
} from '../../components/Icons';
import {SpotlightCard} from '../../components/SpotlightCard';
import {PROFILE, SITE_CONTENT, type ThemeMode} from '../../data/portfolio';
import {copyText} from '../../utils/clipboard';
import {EmailTechBackdrop} from './EmailTechBackdrop';

type EmailCardView = 'default' | 'compose' | 'ready';

export function EmailCard({theme}: {theme: ThemeMode}) {
  const copy = SITE_CONTENT.contact.email;
  const prefersReducedMotion = useReducedMotion();
  const [view, setView] = useState<EmailCardView>('default');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [emailMessage, setEmailMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const trimmedName = senderName.trim();
  const trimmedSubject = emailSubject.trim();
  const trimmedMessage = emailMessage.trim();
  const resolvedSubject =
    trimmedSubject ||
    (trimmedName
      ? `Contato de ${trimmedName} pelo portfólio`
      : 'Contato pelo portfólio');
  const resolvedBody = trimmedName
    ? `${trimmedMessage}\n\n—\n${trimmedName}`
    : trimmedMessage;

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    resolvedSubject,
  )}&body=${encodeURIComponent(resolvedBody)}`;
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email,
  )}&su=${encodeURIComponent(resolvedSubject)}&body=${encodeURIComponent(
    resolvedBody,
  )}`;

  const cardTransition = prefersReducedMotion
    ? {duration: 0}
    : {duration: 0.36, ease: [0.22, 1, 0.36, 1] as const};

  const handleCopyEmail = async () => {
    const ok = await copyText(PROFILE.email);
    if (ok) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleOpenCompose = () => {
    setFormError(null);
    setView('compose');
    window.setTimeout(() => {
      nameInputRef.current?.focus({preventScroll: true});
    }, 380);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!trimmedName) {
      setFormError(copy.nameRequiredError);
      return;
    }
    if (!trimmedMessage) {
      setFormError(copy.messageRequiredError);
      return;
    }

    setFormError(null);
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setView('ready');
  };

  const handleCopyDraft = async () => {
    const fullText = `Para: ${PROFILE.email}\nAssunto: ${resolvedSubject}\n\n${resolvedBody}`;
    const ok = await copyText(fullText);
    if (ok) {
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2000);
    }
  };

  const handleReset = () => {
    setView('default');
    setFormError(null);
    setSenderName('');
    setEmailSubject('');
    setEmailMessage('');
    setCopiedDraft(false);
  };

  return (
    <SpotlightCard
      theme={theme}
      restingBorder={false}
      intensity={0}
      borderGlow={theme === 'dark' ? 0.36 : 0.26}
      spotlightSize={300}
      proximity={80}
      smoothing={0.3}
      flare={false}
      grain={0}
      style={{'--spotlight-card-surface': 'var(--surface)'} as CSSProperties}
      className="h-full"
    >
      <article
        className="flex h-full flex-col justify-between p-6 sm:p-7"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && view === 'compose') {
            setView('default');
            setFormError(null);
          }
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {view === 'default' && (
            <motion.div
              key="email-default"
              initial={
                prefersReducedMotion ? false : {opacity: 0, y: 10, scale: 0.985}
              }
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={
                prefersReducedMotion
                  ? undefined
                  : {opacity: 0, y: -8, scale: 0.985}
              }
              transition={cardTransition}
              className="flex h-full flex-col"
            >
              <div className="relative z-10">
                <p className="card-eyebrow">{copy.eyebrow}</p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-display mt-3 block break-all text-xl font-bold tracking-tight text-[var(--fg)] transition-colors duration-150 hover:text-[var(--accent)] sm:text-[22px]"
                >
                  {PROFILE.email}
                </a>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleOpenCompose}
                    className="btn-primary"
                  >
                    <span className="btn-primary-label">
                      <span aria-hidden="true" className="btn-primary-dot" />
                      <span>{copy.sendCta}</span>
                    </span>
                    <span aria-hidden="true" className="btn-primary-arrow">
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-soft"
                  >
                    {copiedEmail ? (
                      <>
                        <CheckIcon className="h-4 w-4 text-[var(--accent)]" />
                        <span>{copy.copiedCta}</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-4 w-4 text-[var(--muted)]" />
                        <span>{copy.copyCta}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="relative -mx-6 mt-2 min-h-[152px] flex-1 overflow-hidden sm:-mx-7 sm:min-h-[168px]">
                <EmailTechBackdrop />
              </div>

              <footer className="relative z-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[var(--border)] pt-5 text-sm text-[var(--muted)]">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFilename}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap text-[var(--fg)] transition-colors duration-150 hover:text-[var(--accent)]"
                >
                  <DownloadIcon className="h-4 w-4" />
                  <span>{copy.resumeCta}</span>
                </a>
                <span aria-hidden="true" className="divider-dot">
                  ·
                </span>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--fg)]"
                >
                  {SITE_CONTENT.hero.linkedinLabel}
                </a>
                <span aria-hidden="true" className="divider-dot">
                  ·
                </span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--fg)]"
                >
                  {SITE_CONTENT.hero.githubLabel}
                </a>
              </footer>
            </motion.div>
          )}

          {view === 'compose' && (
            <motion.form
              key="email-compose"
              onSubmit={handleSubmit}
              noValidate
              initial={
                prefersReducedMotion ? false : {opacity: 0, y: 10, scale: 0.985}
              }
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={
                prefersReducedMotion
                  ? undefined
                  : {opacity: 0, y: -8, scale: 0.985}
              }
              transition={cardTransition}
              className="flex h-full flex-col justify-between gap-4"
            >
              <header className="flex items-start justify-between gap-3">
                <div>
                  <p className="card-eyebrow">{copy.eyebrow}</p>
                  <h3 className="font-display mt-1 text-lg font-bold tracking-tight text-[var(--fg)]">
                    {copy.composeTitle}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setView('default');
                    setFormError(null);
                  }}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-xs font-medium text-[var(--muted)] transition-colors duration-150 hover:bg-[var(--surface-hover)] hover:text-[var(--fg)]"
                >
                  <ChevronLeftIcon className="h-3.5 w-3.5" />
                  <span>{copy.backCta}</span>
                </button>
              </header>

              <div className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="form-label">
                      {copy.nameLabel}
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      maxLength={80}
                      required
                      value={senderName}
                      onChange={(event) => {
                        setSenderName(event.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder={copy.namePlaceholder}
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="form-label">
                      {copy.subjectLabel}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      maxLength={120}
                      value={emailSubject}
                      onChange={(event) => setEmailSubject(event.target.value)}
                      placeholder={copy.subjectPlaceholder}
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="form-label">
                    {copy.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    maxLength={2000}
                    required
                    value={emailMessage}
                    onChange={(event) => {
                      setEmailMessage(event.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder={copy.messagePlaceholder}
                    className="form-textarea"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#e05252]">
                    {formError}
                  </p>
                )}
              </div>

              <footer className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-[var(--subtle)]">
                  {copy.helperNote}
                </span>
                <button type="submit" className="btn-primary">
                  <span className="btn-primary-label">
                    <span aria-hidden="true" className="btn-primary-dot" />
                    <span>{copy.continueCta}</span>
                  </span>
                  <span aria-hidden="true" className="btn-primary-arrow">
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </span>
                </button>
              </footer>
            </motion.form>
          )}

          {view === 'ready' && (
            <motion.div
              key="email-ready"
              initial={
                prefersReducedMotion ? false : {opacity: 0, y: 10, scale: 0.985}
              }
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={
                prefersReducedMotion
                  ? undefined
                  : {opacity: 0, y: -8, scale: 0.985}
              }
              transition={cardTransition}
              className="flex h-full flex-col justify-between gap-5"
            >
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <CheckIcon className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-3 text-xl font-bold tracking-tight text-[var(--fg)]">
                  {copy.readyTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
                  {copy.readyDescription}
                </p>

                <div className="mt-4 rounded-xl bg-[var(--surface-alt)] px-3.5 py-2.5 text-xs">
                  <p className="truncate font-medium text-[var(--fg)]">
                    {resolvedSubject}
                  </p>
                  <p className="mt-0.5 truncate text-[var(--muted)]">
                    Para: {PROFILE.email}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary gap-1.5 px-5 py-2"
                  >
                    <span>{copy.openGmailCta}</span>
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </a>

                  <a href={mailtoUrl} className="btn-soft">
                    {copy.defaultAppCta}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    aria-label={copy.copyDraftAria}
                    title={copiedDraft ? copy.copiedCta : copy.copyDraftTitle}
                    className="btn-icon"
                  >
                    {copiedDraft ? (
                      <CheckIcon className="h-4 w-4 text-[var(--accent)]" />
                    ) : (
                      <CopyIcon className="h-4 w-4 text-[var(--muted)]" />
                    )}
                  </button>
                </div>
              </div>

              <footer className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[var(--border)] pt-4 text-sm text-[var(--muted)]">
                <button
                  type="button"
                  onClick={() => setView('compose')}
                  className="cursor-pointer whitespace-nowrap text-[var(--fg)] transition-colors duration-150 hover:text-[var(--accent)]"
                >
                  {copy.editMessageCta}
                </button>
                <span aria-hidden="true" className="divider-dot">
                  ·
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="cursor-pointer whitespace-nowrap transition-colors duration-150 hover:text-[var(--fg)]"
                >
                  {copy.doneCta}
                </button>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </SpotlightCard>
  );
}
