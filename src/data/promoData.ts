export interface NailLook {
  id: string;
  title: string;
  subtitle: string;
  alt: string;
  src: string;
  finishNote: string;
  shapeLabel: string;
}

export const STUDIO_CONFIG = {
  business: 'Layo Nails',
  whatsapp: '2348147406658',
  whatsappDisplay: '+234 814 740 6658',
  offer: '15% off',
  offerHeadline: '15% off your next set',
  offerDetail:
    '15% off your next set for clients who have visited more than twice in 2026. Valid through December.',
  validWindow: 'Valid through Dec 31, 2026',
  eligibilityShort: '3+ visits in 2026',
} as const;

export const NAIL_LOOKS: NailLook[] = [
  {
    id: 'pretty-in-pink',
    title: 'Pretty in pink',
    subtitle: 'Hand-painted stripes & polka dots',
    alt: 'Pink stiletto nails with stripes and polka dots',
    src: '/assets/nails/pretty-in-pink.jpg',
    finishNote: 'Glossy rose-blush base layered with crisp contrast striping and fine dotwork.',
    shapeLabel: 'Stiletto · Gel Art',
  },
  {
    id: 'colour-pop',
    title: 'Colour pop',
    subtitle: 'Vibrant multi-tone stiletto set',
    alt: 'Colourful stiletto nails',
    src: '/assets/nails/colour-pop.jpg',
    finishNote: 'Playful saturated hues balanced with clean negative-space framing and high-shine topcoat.',
    shapeLabel: 'Stiletto · Custom Colour',
  },
  {
    id: 'gold-touch',
    title: 'Gold touch',
    subtitle: 'Sculpted 3D shells & gold chrome',
    alt: 'Gold chrome and 3D shell nails',
    src: '/assets/nails/gold-touch.jpg',
    finishNote: 'Warm metallic chrome accents paired with dimensional shell relief work.',
    shapeLabel: 'Sculpted · Chrome & 3D',
  },
  {
    id: 'soft-floral',
    title: 'Soft & floral',
    subtitle: 'French tips with 3D petals',
    alt: 'French tip nails with 3D flowers',
    src: '/assets/nails/soft-floral.jpg',
    finishNote: 'Sheer neutral base and precision French smile lines finished with delicate 3D blossoms.',
    shapeLabel: 'French · 3D Floral',
  },
];

export const VISIT_OPTIONS = [
  { value: '3', label: '3 times' },
  { value: '4', label: '4 times' },
  { value: '5+', label: '5 times or more' },
  { value: 'less', label: 'Twice or less' },
] as const;

export function normalizeWhatsAppNumber(raw: string): string {
  const cleaned = raw.replace(/[^\d+]/g, '');
  if (cleaned.startsWith('+')) {
    return cleaned.slice(1).replace(/\D/g, '');
  }
  const digits = cleaned.replace(/\D/g, '');
  if (digits.startsWith('00')) {
    return digits.slice(2);
  }
  if (digits.startsWith('0') && digits.length === 11) {
    return `234${digits.slice(1)}`;
  }
  return digits;
}

export function buildLoyaltyClaimMessage(params: {
  name: string;
  visits: string;
  normalizedPhone: string;
  preferredLookTitle?: string;
}): string {
  const base = `Hi ${STUDIO_CONFIG.business}! I’m ${params.name}. I’ve visited more than twice in 2026 (${params.visits} visits) and I’d like to claim the December loyalty offer. My WhatsApp number: +${params.normalizedPhone}`;
  if (params.preferredLookTitle) {
    return `${base}. Look I’m eyeing: ${params.preferredLookTitle}.`;
  }
  return base;
}
