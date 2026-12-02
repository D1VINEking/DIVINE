export type NailShape = 'stiletto' | 'almond' | 'square';

export interface NailLook {
  id: string;
  title: string;
  subtitle: string;
  alt: string;
  src: string;
  finishNote: string;
  shape: NailShape;
  shapeLabel: string;
}

export const STUDIO_CONFIG = {
  business: 'Layo Nails',
  whatsapp: '2348147406658',
  whatsappDisplay: '+234 814 740 6658',
  offer: '15% off',
  offerHeadline: '15% off your next set',
  offerDetail:
    '15% off your next set for clients who have visited more than twice in 2026. Clients with 7+ visits also unlock home service. Promo runs December 15 – December 27, 2026.',
  validWindow: 'Dec 15 – Dec 27, 2026',
  eligibilityShort: '3+ visits in 2026',
  homeServiceEligibility: '7+ visits in 2026',
} as const;

export const NAIL_LOOKS: NailLook[] = [
  {
    id: 'crimson-crescent-stiletto',
    title: 'Crimson crescent',
    subtitle: 'Double-line burgundy French stiletto',
    alt: 'Pink stiletto nails with crimson double-crescent French tips',
    src: '/assets/aistudio/FullSizeRender_44b3d8e9.jpeg',
    shape: 'stiletto',
    shapeLabel: 'Stiletto · Nail Art',
    finishNote: 'Sharp stiletto silhouette finished with layered deep-red curves over glossy sheer pink.',
  },
  {
    id: 'gold-chrome-almond',
    title: 'Sculpted gold chrome',
    subtitle: 'Double-contour gold French almond',
    alt: 'Pink almond nails with sculpted gold chrome French tips',
    src: '/assets/aistudio/IMG_2756_187be45c.jpeg',
    shape: 'almond',
    shapeLabel: 'Almond · Chrome Nail Art',
    finishNote: 'Clean tapered almond tips accented with liquid-mirror gold chrome contours.',
  },
  {
    id: 'soft-floral-square',
    title: 'Soft & floral',
    subtitle: 'French tips with 3D petals',
    alt: 'Square French tip nails with 3D flowers',
    src: '/assets/nails/soft-floral.jpg',
    shape: 'square',
    shapeLabel: 'Square · French & 3D Floral',
    finishNote: 'Crisp square smile lines and sheer neutral base finished with sculpted 3D blossoms.',
  },
  {
    id: 'champagne-sparkle-almond',
    title: 'Champagne & silver sparkle',
    subtitle: 'Glitter-dusted French almond',
    alt: 'Pink almond nails with gold and silver glitter French tips',
    src: '/assets/aistudio/IMG_6093_6d8768d6.jpeg',
    shape: 'almond',
    shapeLabel: 'Almond · Glitter French',
    finishNote: 'Soft almond tips edged with fine champagne gold and icy silver shimmer.',
  },
  {
    id: 'rainbow-linework-stiletto',
    title: 'Rainbow linework',
    subtitle: 'Multi-tone striped stiletto French',
    alt: 'Stiletto nails with blue, brown, yellow, and pink striped French tips',
    src: '/assets/aistudio/IMG_6117_c0a1ce18.jpeg',
    shape: 'stiletto',
    shapeLabel: 'Stiletto · Nail Art',
    finishNote: 'Precision pointed tips featuring crisp cobalt, cocoa, sunlit yellow, and rose-pink curves.',
  },
  {
    id: 'gold-leopard-stiletto',
    title: 'Gold leopard French',
    subtitle: 'Shimmer gold tips with leopard spots',
    alt: 'Pink stiletto nails with gold shimmer and black leopard print French tips',
    src: '/assets/aistudio/IMG_4474_4fad4497.jpeg',
    shape: 'stiletto',
    shapeLabel: 'Stiletto · Nail Art',
    finishNote: 'Luminous gold glitter French tips detailed with hand-painted black leopard spots.',
  },
  {
    id: 'pretty-in-pink',
    title: 'Pretty in pink',
    subtitle: 'Hand-painted stripes & polka dots',
    alt: 'Pink stiletto nails with stripes and polka dots',
    src: '/assets/nails/pretty-in-pink.jpg',
    shape: 'stiletto',
    shapeLabel: 'Stiletto · Nail Art',
    finishNote: 'Glossy rose-blush base layered with crisp contrast striping and fine dotwork.',
  },
  {
    id: 'colour-pop',
    title: 'Colour pop',
    subtitle: 'Vibrant multi-tone stiletto set',
    alt: 'Colourful stiletto nails',
    src: '/assets/nails/colour-pop.jpg',
    shape: 'stiletto',
    shapeLabel: 'Stiletto · Custom Nail Art',
    finishNote: 'Playful saturated hues balanced with clean negative-space framing and high-shine topcoat.',
  },
  {
    id: 'gold-touch',
    title: 'Gold touch',
    subtitle: 'Sculpted 3D shells & gold chrome',
    alt: 'Gold chrome and 3D shell nails',
    src: '/assets/nails/gold-touch.jpg',
    shape: 'stiletto',
    shapeLabel: 'Stiletto · Chrome & 3D Nail Art',
    finishNote: 'Warm metallic chrome accents paired with dimensional floral and shell relief work.',
  },
];

export const VISIT_OPTIONS = [
  { value: '3', label: '3 times' },
  { value: '4', label: '4 times' },
  { value: '5-6', label: '5–6 times' },
  { value: '7+', label: '7 times or more (Home service eligible)' },
  { value: 'less', label: 'Twice or less' },
] as const;

export const SERVICE_TYPE_OPTIONS = [
  {
    value: 'studio',
    label: 'Studio appointment',
    note: 'Available for all eligible clients (3+ visits)',
  },
  {
    value: 'home',
    label: 'Home service',
    note: 'Exclusive to clients with 7+ visits in 2026',
  },
] as const;

export type ServiceType = (typeof SERVICE_TYPE_OPTIONS)[number]['value'];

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
  serviceType: ServiceType;
  normalizedPhone: string;
  preferredLookTitle?: string;
}): string {
  const serviceText =
    params.serviceType === 'home'
      ? 'I would also like to book Home Service (7+ visits).'
      : 'Service preference: Studio appointment.';

  const base = `Hi ${STUDIO_CONFIG.business}! I’m ${params.name}. I’ve visited more than twice in 2026 (${params.visits} visits) and I’d like to claim the December loyalty offer. ${serviceText} My WhatsApp number: +${params.normalizedPhone}`;
  if (params.preferredLookTitle) {
    return `${base} Look I’m eyeing: ${params.preferredLookTitle}.`;
  }
  return base;
}
