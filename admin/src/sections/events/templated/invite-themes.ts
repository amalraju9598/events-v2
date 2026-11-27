import type { InviteDesign, InviteCategory } from './themed-invite';

// ----------------------------------------------------------------------

const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`;

const d = (
  layout: InviteDesign['layout'],
  [bg, surface, text, accent, muted]: string[],
  [script, body]: string[],
  ornament: string,
  photoId: string
): InviteDesign => ({ layout, colors: { bg, surface, text, accent, muted }, fonts: { script, body }, ornament, image: img(photoId) });

const DESIGNS = {
  scarlet: d('framed', ['#3d0a14', '#561020', '#fbeee6', '#e8b04b', '#d9b3a8'], ['Great Vibes', 'Cormorant Garamond'], '❦', '1529634806980-85c3dd6d34ac'),
  ivory: d('split', ['#fbf8f1', '#f1ece0', '#3b3a30', '#8a9a5b', '#7a7768'], ['Parisienne', 'Lora'], '❧', '1502635385003-ee1e6a1a742d'),
  starlit: d('classic', ['#0b1026', '#141b3d', '#e8ecff', '#c9d4ff', '#9aa3c7'], ['Allura', 'Josefin Sans'], '✦', '1444703686981-a3abbc4d4fe3'),
  lotus: d('framed', ['#f7f1e8', '#ece3f2', '#3a2a4a', '#7b4a9e', '#7d7286'], ['Pinyon Script', 'Marcellus'], '❀', '1487530811176-3780de880c2d'),
  champagne: d('classic', ['#111111', '#1c1c1c', '#f4efe6', '#d8c3a5', '#a89f91'], ['Italiana', 'Cormorant Garamond'], '✧', '1460978812857-470ed1c77af0'),
  emerald: d('split', ['#f6f4ec', '#e3ece6', '#1f3a2e', '#1f6f4a', '#5f7268'], ['Alex Brush', 'Playfair Display'], '❦', '1523438885200-e635ba2c371e'),
  midnightEmerald: d('classic', ['#06201a', '#0b2e25', '#eaf3ee', '#d4af37', '#9fb8ad'], ['Great Vibes', 'Cinzel'], '✦', '1475070929565-c985b496cb9f'),
  swan: d('framed', ['#fdfbfb', '#f6eef0', '#4a4248', '#b48a9a', '#8b8288'], ['Allura', 'Quicksand'], '♡', '1537633552985-df8429e8048b'),
  olive: d('split', ['#f3efe2', '#e6e2cc', '#3d3a26', '#6b7a3a', '#7d7660'], ['Sacramento', 'Libre Baskerville'], '❧', '1519225421980-715cb0215aed'),
  violet: d('classic', ['#1a0b2e', '#26113f', '#f3eaff', '#c77dff', '#b9a5d1'], ['Great Vibes', 'Poppins'], '✧', '1533109721025-d1ae7ee7c1e1'),
  gilded: d('framed', ['#0d0d0d', '#171717', '#f5f0e1', '#d4af37', '#b3a98f'], ['Pinyon Script', 'Cinzel'], '❖', '1583939003579-730e3918a45a'),
  marigold: d('framed', ['#fff4e0', '#ffe6bf', '#5a1a0c', '#c2410c', '#8a5a3c'], ['Dancing Script', 'Yeseva One'], '✺', '1505932794465-147d1f1b2c97'),
  moonlit: d('classic', ['#0f1a2e', '#16253f', '#f1ead8', '#e6c77a', '#a6aec2'], ['Parisienne', 'Cormorant Garamond'], '☾', '1494774157365-9e04c6720e47'),
  constellation: d('framed', ['#14103a', '#1d1752', '#f0eaff', '#e0b94f', '#a9a2d0'], ['Great Vibes', 'Cinzel'], '✶', '1419242902214-272b3f66ee7a'),
  lavender: d('split', ['#f8f5fc', '#ede6f7', '#3e3450', '#8e6bbf', '#827a8f'], ['Alex Brush', 'Lora'], '✿', '1462275646964-a0e3386b89fa'),
  forest: d('classic', ['#0e2324', '#163233', '#f2ece4', '#f2a7b6', '#a9bdb8'], ['Dancing Script', 'Philosopher'], '✧', '1441974231531-c6227db76b6e'),
  goldenHour: d('split', ['#fff8ec', '#fbecd0', '#4a3418', '#c98a1a', '#8b7556'], ['Sacramento', 'Montserrat'], '✺', '1470252649378-9c29740c9fa8'),
  sepia: d('framed', ['#f4ead9', '#eadbc2', '#4b3621', '#8b5e34', '#7d6a55'], ['Pinyon Script', 'Libre Baskerville'], '❦', '1507504031003-b417219a0fde'),
  crimson: d('split', ['#fffafa', '#fbe9e9', '#3a1010', '#c1121f', '#8a5c5c'], ['Great Vibes', 'Playfair Display'], '♡', '1530023367847-a683933f4172'),
  sacred: d('classic', ['#3b0a0a', '#4f1010', '#fff3dc', '#f0c05a', '#d8b9a0'], ['Alex Brush', 'Marcellus'], '✶', '1465495976277-4387d4b0b4c6'),
  pearl: d('framed', ['#fbfaf8', '#f1eeea', '#44403c', '#b08d8d', '#8a837c'], ['Allura', 'Cormorant Garamond'], '✧', '1515934751635-c81c6bc9a2d8'),
  crescent: d('classic', ['#062b23', '#0a3a2f', '#f3efe0', '#d9b65d', '#a9c2b5'], ['Aref Ruqaa', 'Amiri'], '☾', '1532712938310-34cb3982ef74'),
  mehr: d('framed', ['#0b2a33', '#103a46', '#eef6f5', '#e2c275', '#9fbcc0'], ['Great Vibes', 'Amiri'], '☾', '1520854221256-17451cc331bf'),
  lilac: d('split', ['#f7f3fb', '#ebe2f5', '#3d2f52', '#7d5ba6', '#857a92'], ['Parisienne', 'Amiri'], '✿', '1525258946800-98cfd641d0de'),
  lamplight: d('framed', ['#f6f0fa', '#ebdff3', '#3f2a52', '#c58b2b', '#7f7091'], ['Dancing Script', 'Marcellus'], '✺', '1469371670807-013ccf25f16a'),
  maharani: d('framed', ['#4a0e0e', '#5e1414', '#fff1d6', '#f2c14e', '#e0bba0'], ['Great Vibes', 'Yeseva One'], '❖', '1511285560929-80b456fea0bc'),
  aurora: d('classic', ['#071a24', '#0c2633', '#e6fbf7', '#5ef0c8', '#9cc3c7'], ['Sacramento', 'Josefin Sans'], '✦', '1557672172-298e090bd0f1'),
  roseGold: d('split', ['#fdf6f3', '#f7e4dd', '#4a3430', '#b76e79', '#8c7570'], ['Pinyon Script', 'Playfair Display'], '❀', '1501901609772-df0848060b33'),
  tiara: d('framed', ['#fff0f6', '#ffe0ee', '#5a2347', '#d63384', '#9a6a86'], ['Pacifico', 'Quicksand'], '♛', '1464349095431-e9a21285b5f3'),
  confetti: d('split', ['#fffdf5', '#fff1c9', '#2b2d42', '#ef476f', '#6c6f84'], ['Pacifico', 'Fredoka'], '✺', '1530103862676-de8c9debad1d'),
  lamb: d('framed', ['#f4f9ff', '#e5f0fb', '#2c3e55', '#5b8fc7', '#6d7f94'], ['Allura', 'Quicksand'], '✝', '1544126592-807ade215a0b'),
  named: d('split', ['#f5f7f0', '#e6ecdd', '#33402c', '#7a9a6a', '#6f7a66'], ['Parisienne', 'Lora'], '✝', '1519689680058-324335c77eba'),
  simply: d('classic', ['#ffffff', '#f5f5f5', '#2f2f2f', '#9a8c73', '#7a7a7a'], ['Italiana', 'Josefin Sans'], '✝', '1438032005730-c779502df39b'),
} satisfies Record<string, InviteDesign>;

type DesignName = keyof typeof DESIGNS;

export type InviteTheme = { key: string; name: string; category: InviteCategory; design: InviteDesign };

// Keys, names and categories must stay in sync with backend/prisma/seed.ts (INVITE_TEMPLATES).
const t = (key: string, name: string, category: InviteCategory, design: DesignName): InviteTheme => ({
  key,
  name,
  category,
  design: DESIGNS[design],
});

export const INVITE_THEMES: InviteTheme[] = [
  // Wedding
  t('scarlet-serenade', 'Scarlet Serenade', 'wedding', 'scarlet'),
  t('ivory-whisper', 'Ivory Whisper', 'wedding', 'ivory'),
  t('starlit-vows', 'Starlit Vows', 'wedding', 'starlit'),
  t('lotus-lullaby', 'Lotus Lullaby', 'wedding', 'lotus'),
  t('forever-and-always', 'Forever & Always', 'wedding', 'champagne'),
  t('emerald-ever-after', 'Emerald Ever After', 'wedding', 'emerald'),
  t('midnight-emerald', 'Midnight Emerald', 'wedding', 'midnightEmerald'),
  t('swan-lake-sonnet', 'Swan Lake Sonnet', 'wedding', 'swan'),
  t('olive-branch-promise', 'Olive Branch Promise', 'wedding', 'olive'),
  t('violet-velvet-night', 'Violet Velvet Night', 'wedding', 'violet'),
  t('gilded-gala', 'Gilded Gala', 'wedding', 'gilded'),
  t('marigold-mandap', 'Marigold Mandap', 'wedding', 'marigold'),
  t('moonlit-promise', 'Moonlit Promise', 'wedding', 'moonlit'),
  t('royal-constellation', 'Royal Constellation', 'wedding', 'constellation'),
  t('lavender-fields-forever', 'Lavender Fields Forever', 'wedding', 'lavender'),
  t('fairytale-forest', 'Fairytale Forest', 'wedding', 'forest'),
  t('golden-hour-hearts', 'Golden Hour Hearts', 'wedding', 'goldenHour'),
  t('sepia-sweethearts', 'Sepia Sweethearts', 'wedding', 'sepia'),
  t('crimson-kiss', 'Crimson Kiss', 'wedding', 'crimson'),
  t('sacred-stars', 'Sacred Stars', 'wedding', 'sacred'),
  t('promise-in-pearl', 'Promise in Pearl', 'wedding', 'pearl'),
  t('crescent-blessings', 'Crescent Blessings', 'wedding', 'crescent'),
  t('mehr-and-moonlight', 'Mehr & Moonlight', 'wedding', 'mehr'),
  t('lilac-qubool', 'Lilac Qubool', 'wedding', 'lilac'),
  t('lamplight-love', 'Lamplight Love', 'wedding', 'lamplight'),
  t('maharani-maroon', 'Maharani Maroon', 'wedding', 'maharani'),
  t('northern-lights-love', 'Northern Lights Love', 'wedding', 'aurora'),
  t('rose-gold-reverie', 'Rose Gold Reverie', 'wedding', 'roseGold'),
  // Engagement
  t('say-yes-in-scarlet', 'Say Yes in Scarlet', 'engagement', 'scarlet'),
  t('ivory-promise-ring', 'Ivory Promise Ring', 'engagement', 'ivory'),
  t('written-in-the-stars', 'Written in the Stars', 'engagement', 'starlit'),
  t('lotus-promise', 'Lotus Promise', 'engagement', 'lotus'),
  t('champagne-yes', 'Champagne Yes', 'engagement', 'champagne'),
  t('emerald-sparkle', 'Emerald Sparkle', 'engagement', 'emerald'),
  t('midnight-proposal', 'Midnight Proposal', 'engagement', 'midnightEmerald'),
  t('two-swans-one-ring', 'Two Swans, One Ring', 'engagement', 'swan'),
  t('olive-you-forever', 'Olive You Forever', 'engagement', 'olive'),
  t('ultraviolet-yes', 'Ultraviolet Yes', 'engagement', 'violet'),
  t('golden-ring-soiree', 'Golden Ring Soirée', 'engagement', 'gilded'),
  t('over-the-moon', 'Over the Moon', 'engagement', 'moonlit'),
  t('starry-solitaire', 'Starry Solitaire', 'engagement', 'constellation'),
  t('golden-hour-proposal', 'Golden Hour Proposal', 'engagement', 'goldenHour'),
  t('vintage-ring-waltz', 'Vintage Ring Waltz', 'engagement', 'sepia'),
  t('red-hot-rendezvous', 'Red Hot Rendezvous', 'engagement', 'crimson'),
  t('lantern-lit-promise', 'Lantern-Lit Promise', 'engagement', 'lamplight'),
  t('royal-roka', 'Royal Roka', 'engagement', 'maharani'),
  t('glow-and-behold', 'Glow & Behold', 'engagement', 'aurora'),
  // Birthday
  t('tiara-twinkle-party', 'Tiara Twinkle Party', 'birthday', 'tiara'),
  t('confetti-pop-party', 'Confetti Pop Party', 'birthday', 'confetti'),
  // Baptism
  t('little-lamb-blessing', 'Little Lamb Blessing', 'baptism', 'lamb'),
  t('blessed-and-named', 'Blessed & Named', 'baptism', 'named'),
  t('simply-blessed', 'Simply Blessed', 'baptism', 'simply'),
];

// ----------------------------------------------------------------------

// Mock values for the Templates Preview page; identifiers match the fields the seed links to each template.
const inAMonth = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

const SAMPLE_PEOPLE: Record<InviteCategory, [string, string, string][]> = {
  wedding: [
    ['spouse_1', 'Aarav Nair', 'text'],
    ['spouse_2', 'Meera Joseph', 'text'],
    ['spouse_1_image', img('1506794778202-cad84cf45f1d'), 'image'],
    ['spouse_2_image', img('1534528741775-53994a69daeb'), 'image'],
    ['spouse_1_details', 'Son of Mr. Rajan Nair & Mrs. Latha Nair', 'long_text'],
    ['spouse_2_details', 'Daughter of Mr. Joseph Mathew & Mrs. Anitha Joseph', 'long_text'],
  ],
  engagement: [],
  birthday: [
    ['celebrant_name', 'Aanya', 'text'],
    ['celebrant_image', img('1519689680058-324335c77eba'), 'image'],
    ['celebrant_details', 'Turning ONE! Daughter of Rahul & Priya', 'long_text'],
  ],
  baptism: [
    ['celebrant_name', 'Baby Ethan', 'text'],
    ['celebrant_image', img('1544126592-807ade215a0b'), 'image'],
    ['celebrant_details', 'Beloved son of Joel & Maria', 'long_text'],
  ],
};
SAMPLE_PEOPLE.engagement = SAMPLE_PEOPLE.wedding;

const SAMPLE_INTRO: Record<InviteCategory, string> = {
  wedding: 'With joyful hearts, we invite you to share in our happiness as we exchange vows and begin our forever.',
  engagement: 'He asked, she said yes! Join us as we exchange rings and toast to the beginning of our journey.',
  birthday: 'Balloons, cake and lots of giggles — come celebrate a very special birthday with us!',
  baptism: 'Our hearts are full as our little one is welcomed into the faith. Please join us in prayer and celebration.',
};

const SAMPLE_GALLERY: Record<InviteCategory, string[]> = {
  wedding: ['1465495976277-4387d4b0b4c6', '1515934751635-c81c6bc9a2d8', '1522673607200-164d1b6ce486'],
  engagement: ['1465495976277-4387d4b0b4c6', '1515934751635-c81c6bc9a2d8', '1522673607200-164d1b6ce486'],
  birthday: ['1530103862676-de8c9debad1d', '1513151233558-d860c5398176', '1464349095431-e9a21285b5f3'],
  baptism: ['1544126592-807ade215a0b', '1438032005730-c779502df39b', '1462275646964-a0e3386b89fa'],
};

export const sampleFields = (theme: InviteTheme) =>
  [
    ['banner_image', theme.design.image, 'image'],
    ['event_date', inAMonth, 'date'],
    ['detailed_description', SAMPLE_INTRO[theme.category], 'long_text'],
    ...SAMPLE_PEOPLE[theme.category],
    ['ceremony_time', '10:30 AM', 'text'],
    ['ceremony_address', "St. Mary's Cathedral, Fort Kochi", 'location'],
    ['reception_time', '12:30 PM onwards', 'text'],
    ['reception_address', 'The Grand Ballroom, Marine Drive, Kochi', 'location'],
    ...SAMPLE_GALLERY[theme.category].map((id, i) => [`gallery_image_${i + 1}`, img(id), 'image']),
    ['youtube_video_id', 'Czd5zGd9DlY', 'text'],
    ['dress_code', 'Pastels & ivory', 'text'],
    ['rsvp_phone', '+91 98765 43210', 'text'],
  ].map(([identifier, value, type]) => ({ identifier, value, type }));

export const sampleEvent = (theme: InviteTheme) => ({
  name: theme.name,
  description: SAMPLE_INTRO[theme.category],
  event_date: inAMonth,
  start_date: inAMonth,
});
