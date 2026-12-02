import { Check, Copy, ExternalLink, MessageCircle } from 'lucide-react';
import { FormEvent, RefObject, useMemo, useState } from 'react';
import {
  buildLoyaltyClaimMessage,
  NAIL_LOOKS,
  normalizeWhatsAppNumber,
  SERVICE_TYPE_OPTIONS,
  ServiceType,
  STUDIO_CONFIG,
  VISIT_OPTIONS,
} from '../data/promoData';
import { StudioImage } from './StudioImage';

interface ClaimOfferSectionProps {
  selectedLookId: string;
  onChangeSelectedLook: (lookId: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface ClaimResult {
  message: string;
  whatsappAppHref: string;
  whatsappWebHref: string;
  studioPhoneDigits: string;
}

export function ClaimOfferSection({
  selectedLookId,
  onChangeSelectedLook,
  nameInputRef,
}: ClaimOfferSectionProps) {
  const [name, setName] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [visits, setVisits] = useState('');
  const [serviceType, setServiceType] = useState<ServiceType>('studio');
  const [confirmed, setConfirmed] = useState(false);
  const [status, setStatus] = useState<{ type: 'err' | 'ok'; text: string } | null>(null);
  const [claimResult, setClaimResult] = useState<ClaimResult | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedLook = useMemo(
    () => NAIL_LOOKS.find((item) => item.id === selectedLookId) ?? null,
    [selectedLookId]
  );

  const avatarLook = selectedLook ?? NAIL_LOOKS[0];

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setCopied(false);

    const trimmedName = name.trim();
    const normalizedNum = normalizeWhatsAppNumber(phoneInput);

    if (!trimmedName) {
      setClaimResult(null);
      setStatus({ type: 'err', text: 'Please enter your name.' });
      return;
    }

    if (normalizedNum.length < 10 || normalizedNum.length > 15) {
      setClaimResult(null);
      setStatus({ type: 'err', text: 'Please enter a valid WhatsApp number.' });
      return;
    }

    if (!visits) {
      setClaimResult(null);
      setStatus({ type: 'err', text: 'Please tell us how many times you’ve visited.' });
      return;
    }

    if (visits === 'less') {
      setClaimResult(null);
      setStatus({
        type: 'err',
        text: 'This offer is for clients who’ve visited more than twice this year. Can’t wait to see you soon!',
      });
      return;
    }

    if (serviceType === 'home' && visits !== '7+') {
      setClaimResult(null);
      setStatus({
        type: 'err',
        text: 'Home service is reserved for clients with 7+ visits in 2026. Select 7 times or more, or choose Studio appointment.',
      });
      return;
    }

    if (!confirmed) {
      setClaimResult(null);
      setStatus({ type: 'err', text: 'Please tick the box to confirm your visits.' });
      return;
    }

    const studioDigits = STUDIO_CONFIG.whatsapp.replace(/\D/g, '');
    const message = buildLoyaltyClaimMessage({
      name: trimmedName,
      visits,
      serviceType,
      normalizedPhone: normalizedNum,
      preferredLookTitle: selectedLook?.title,
    });
    const encoded = encodeURIComponent(message);

    setClaimResult({
      message,
      whatsappAppHref: `whatsapp://send?phone=${studioDigits}&text=${encoded}`,
      whatsappWebHref: `https://wa.me/${studioDigits}?text=${encoded}`,
      studioPhoneDigits: studioDigits,
    });
    setStatus({
      type: 'ok',
      text: 'Your loyalty confirmation is ready. Tap below to send it on WhatsApp.',
    });
  };

  const handleCopy = async () => {
    if (!claimResult) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(claimResult.message);
      } else {
        const textarea = document.getElementById('claim-message-preview') as HTMLTextAreaElement | null;
        textarea?.select();
        document.execCommand('copy');
      }
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="claim" className="py-16 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 rounded-xl border border-[#EADCE2] dark:border-[#361F2C] bg-white dark:bg-[#22141C] p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#EADCE2] dark:border-[#4A2B3B] shrink-0 bg-[#F4E9EE] dark:bg-[#2A1722]">
              <StudioImage src={avatarLook.src} alt={avatarLook.alt} title={avatarLook.title} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A1C46] dark:text-[#F49AC0]">
                {STUDIO_CONFIG.business}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25131C] dark:text-[#FAF0F4] mt-0.5">
                Claim your treat
              </h2>
              <p className="text-sm text-[#6B4B59] dark:text-[#CBA9B9] mt-1">
                Confirm your visits and send your offer on WhatsApp.
              </p>
            </div>
          </div>

          <dl className="pt-5 border-t border-[#EADCE2] dark:border-[#361F2C] space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#6B4B59] dark:text-[#CBA9B9]">Offer</dt>
              <dd className="font-semibold text-[#7A1C46] dark:text-[#F49AC0]">
                {STUDIO_CONFIG.offerHeadline}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#6B4B59] dark:text-[#CBA9B9]">15% Off Eligibility</dt>
              <dd className="font-medium text-[#25131C] dark:text-[#FAF0F4]">
                {STUDIO_CONFIG.eligibilityShort}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#6B4B59] dark:text-[#CBA9B9]">Home Service</dt>
              <dd className="font-medium text-[#25131C] dark:text-[#FAF0F4]">
                {STUDIO_CONFIG.homeServiceEligibility}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#6B4B59] dark:text-[#CBA9B9]">Promo Dates</dt>
              <dd className="font-medium text-[#25131C] dark:text-[#FAF0F4]">
                {STUDIO_CONFIG.validWindow}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#6B4B59] dark:text-[#CBA9B9]">Studio WhatsApp</dt>
              <dd className="font-mono text-xs sm:text-sm text-[#25131C] dark:text-[#FAF0F4]">
                {STUDIO_CONFIG.whatsappDisplay}
              </dd>
            </div>
          </dl>

          <div className="pt-5 border-t border-[#EADCE2] dark:border-[#361F2C]">
            <label
              htmlFor="preferred-look"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#6B4B59] dark:text-[#CBA9B9] mb-2"
            >
              Optional: Set you’re eyeing
            </label>
            <select
              id="preferred-look"
              value={selectedLookId}
              onChange={(e) => onChangeSelectedLook(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#D9C2CC] dark:border-[#4A2B3B] bg-[#FBF8F7] dark:bg-[#170E13] text-sm text-[#25131C] dark:text-[#FAF0F4] focus:outline-2 focus:outline-[#7A1C46] dark:focus:outline-[#F49AC0]"
            >
              <option value="">Decide at my appointment</option>
              {NAIL_LOOKS.map((look) => (
                <option key={look.id} value={look.id}>
                  {look.title} ({look.shape}) — {look.subtitle}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-[#EADCE2] dark:border-[#361F2C] bg-white dark:bg-[#22141C] p-6 sm:p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-[#25131C] dark:text-[#FAF0F4] mb-1.5"
              >
                Your name
              </label>
              <input
                ref={nameInputRef}
                id="name"
                type="text"
                autoComplete="name"
                placeholder="e.g. Ada"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full min-h-[46px] px-4 rounded-lg border border-[#D9C2CC] dark:border-[#4A2B3B] bg-[#FBF8F7] dark:bg-[#170E13] text-base text-[#25131C] dark:text-[#FAF0F4] placeholder:text-[#9A7A89] focus:outline-2 focus:outline-[#7A1C46] dark:focus:outline-[#F49AC0]"
              />
            </div>

            <div>
              <label
                htmlFor="wa"
                className="block text-sm font-semibold text-[#25131C] dark:text-[#FAF0F4] mb-1.5"
              >
                Your WhatsApp number
              </label>
              <input
                id="wa"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="e.g. 0803 123 4567"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                required
                className="w-full min-h-[46px] px-4 rounded-lg border border-[#D9C2CC] dark:border-[#4A2B3B] bg-[#FBF8F7] dark:bg-[#170E13] text-base text-[#25131C] dark:text-[#FAF0F4] placeholder:text-[#9A7A89] focus:outline-2 focus:outline-[#7A1C46] dark:focus:outline-[#F49AC0]"
              />
              <p className="mt-1.5 text-xs text-[#6B4B59] dark:text-[#CBA9B9]">
                Include your country code if you’re outside Nigeria. Local 11-digit numbers convert automatically to +234.
              </p>
            </div>

            <div>
              <label
                htmlFor="visits"
                className="block text-sm font-semibold text-[#25131C] dark:text-[#FAF0F4] mb-1.5"
              >
                How many times have you visited this year?
              </label>
              <select
                id="visits"
                value={visits}
                onChange={(e) => {
                  const nextVisits = e.target.value;
                  setVisits(nextVisits);
                  if (nextVisits === '7+') {
                    setServiceType('home');
                  } else if (serviceType === 'home') {
                    setServiceType('studio');
                  }
                }}
                required
                className="w-full min-h-[46px] px-4 rounded-lg border border-[#D9C2CC] dark:border-[#4A2B3B] bg-[#FBF8F7] dark:bg-[#170E13] text-base text-[#25131C] dark:text-[#FAF0F4] focus:outline-2 focus:outline-[#7A1C46] dark:focus:outline-[#F49AC0]"
              >
                <option value="">Select…</option>
                {VISIT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#25131C] dark:text-[#FAF0F4] mb-2">
                Service preference
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICE_TYPE_OPTIONS.map((option) => {
                  const isSelected = serviceType === option.value;
                  return (
                    <label
                      key={option.value}
                      className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                        isSelected
                          ? 'border-[#7A1C46] dark:border-[#F49AC0] bg-[#F6EDF1] dark:bg-[#2E1B26]'
                          : 'border-[#EADCE2] dark:border-[#3D2331] bg-[#FBF8F7] dark:bg-[#1A1016]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="serviceType"
                        value={option.value}
                        checked={isSelected}
                        onChange={() => setServiceType(option.value)}
                        className="mt-1 w-4 h-4 accent-[#7A1C46] dark:accent-[#F49AC0] shrink-0 cursor-pointer"
                      />
                      <span>
                        <span className="block text-sm font-semibold text-[#25131C] dark:text-[#FAF0F4]">
                          {option.label}
                        </span>
                        <span className="block text-xs text-[#6B4B59] dark:text-[#CBA9B9] mt-0.5">
                          {option.note}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <label
              htmlFor="ok"
              className="flex items-start gap-3 p-3.5 rounded-lg border border-[#EADCE2] dark:border-[#3D2331] bg-[#FBF8F7] dark:bg-[#1A1016] cursor-pointer"
            >
              <input
                id="ok"
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="mt-0.5 w-5 h-5 accent-[#7A1C46] dark:accent-[#F49AC0] shrink-0 cursor-pointer"
              />
              <span className="text-sm text-[#25131C] dark:text-[#FAF0F4] leading-snug">
                I confirm my 2026 visit count is accurate (3+ visits for 15% off; 7+ visits for home service).
              </span>
            </label>

            <button
              type="submit"
              className="w-full min-h-[48px] px-6 rounded-lg bg-[#7A1C46] hover:bg-[#611437] dark:bg-[#F49AC0] dark:hover:bg-[#F7B2CE] text-white dark:text-[#170E13] text-base font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Confirm on WhatsApp</span>
            </button>

            <div role="status" aria-live="polite" className="min-h-5">
              {status && (
                <p
                  className={`text-sm font-medium ${
                    status.type === 'err'
                      ? 'text-[#B42318] dark:text-[#FF8A80]'
                      : 'text-[#1F7A4D] dark:text-[#6CE0A5]'
                  }`}
                >
                  {status.text}
                </p>
              )}
            </div>
          </form>

          {claimResult && (
            <div className="mt-6 pt-6 border-t border-[#EADCE2] dark:border-[#361F2C] space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={claimResult.whatsappAppHref}
                  className="min-h-[46px] px-4 rounded-lg bg-[#7A1C46] hover:bg-[#611437] dark:bg-[#F49AC0] dark:hover:bg-[#F7B2CE] text-white dark:text-[#170E13] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Open WhatsApp app</span>
                </a>

                <a
                  href={claimResult.whatsappWebHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] px-4 rounded-lg border border-[#7A1C46] dark:border-[#F49AC0] text-[#7A1C46] dark:text-[#F49AC0] hover:bg-[#F6EDF1] dark:hover:bg-[#2E1B26] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Open WhatsApp link instead</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div>
                <label
                  htmlFor="claim-message-preview"
                  className="block text-xs font-medium text-[#6B4B59] dark:text-[#CBA9B9] mb-1.5"
                >
                  Prepared WhatsApp message
                </label>
                <textarea
                  id="claim-message-preview"
                  readOnly
                  rows={3}
                  value={claimResult.message}
                  className="w-full p-3.5 rounded-lg border border-[#D9C2CC] dark:border-[#4A2B3B] bg-[#FBF8F7] dark:bg-[#170E13] text-sm text-[#25131C] dark:text-[#FAF0F4] resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[44px] px-4 rounded-lg border border-[#D9C2CC] dark:border-[#4A2B3B] bg-white dark:bg-[#170E13] hover:border-[#7A1C46] dark:hover:border-[#F49AC0] text-sm font-semibold text-[#25131C] dark:text-[#FAF0F4] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#1F7A4D] dark:text-[#6CE0A5]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy message</span>
                    </>
                  )}
                </button>

                <p className="text-xs text-[#6B4B59] dark:text-[#CBA9B9]">
                  If WhatsApp doesn’t open, copy the message and send it to +{claimResult.studioPhoneDigits}.
                </p>
              </div>
            </div>
          )}

          <p className="mt-6 text-xs text-[#6B4B59] dark:text-[#CBA9B9]">
            Your details are only used to verify your visits and send your offer.
          </p>
        </div>
      </div>
    </section>
  );
}
