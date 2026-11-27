import { PrismaClient, UserType } from '../generated/prisma';
import * as bcrypt from 'bcrypt';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

const dbUrl = process.env.DATABASE_URL || 'mysql://root:@localhost:3306/project_c';
const connectionString = dbUrl.replace(/^mysql:/, 'mariadb:');
const adapter = new PrismaMariaDb(connectionString);
const prisma = new PrismaClient({ adapter });

const CLASSIC_FIELDS = ['title', 'banner_image', 'event_date', 'detailed_description', 'venue_location', 'spouse_1', 'spouse_2'];

const COUPLE_FIELDS = ['spouse_1', 'spouse_2', 'spouse_1_image', 'spouse_2_image', 'spouse_1_details', 'spouse_2_details'];
const SOLO_FIELDS = ['celebrant_name', 'celebrant_image', 'celebrant_details'];
const VENUE_FIELDS = ['ceremony_time', 'ceremony_address', 'reception_time', 'reception_address'];
const INVITE_FIELDS = [
  'banner_image',
  'event_date',
  'detailed_description',
  ...VENUE_FIELDS,
  'gallery_image_1',
  'gallery_image_2',
  'gallery_image_3',
  'youtube_video_id',
  'dress_code',
  'rsvp_phone',
];

type Category = 'wedding' | 'engagement' | 'birthday' | 'baptism' | 'cinematic' | 'cosmic';

const CATEGORY_EVENT_TYPE: Record<Category, string> = {
  wedding: 'wedding-ceremony',
  engagement: 'engagement-ceremony',
  birthday: 'birthday-party',
  baptism: 'baptism-ceremony',
  cinematic: 'wedding-ceremony',
  cosmic: 'wedding-ceremony',
};

const CATEGORY_FIELDS: Record<Category, string[]> = {
  wedding: [...INVITE_FIELDS, ...COUPLE_FIELDS],
  engagement: [...INVITE_FIELDS, ...COUPLE_FIELDS],
  birthday: [...INVITE_FIELDS, ...SOLO_FIELDS],
  baptism: [...INVITE_FIELDS, ...SOLO_FIELDS],
  cinematic: ['banner_image', 'event_date', 'youtube_video_id', ...VENUE_FIELDS, ...COUPLE_FIELDS],
  cosmic: ['background_image', 'background_music', 'event_date', 'youtube_video_id', ...VENUE_FIELDS, ...COUPLE_FIELDS],
};

const photo = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;

// [slug, name, category, price (INR), strikethrough price, preview image].
// Slugs must match the keys in admin/src/sections/events/templated (invite-themes.ts / index.ts).
const INVITE_TEMPLATES: [string, string, Category, number, number, string][] = [
  ['cinematic-gold-template', 'Golden Reel Romance', 'cinematic', 1499, 4999, photo('1519741497674-611481863552')],
  ['cosmic-template', 'Cosmic Blossom', 'cosmic', 1499, 4999, photo('1518005020951-eccb494ad742')],
  // Wedding
  ['scarlet-serenade', 'Scarlet Serenade', 'wedding', 1650, 5999, photo('1529634806980-85c3dd6d34ac')],
  ['ivory-whisper', 'Ivory Whisper', 'wedding', 850, 4999, photo('1502635385003-ee1e6a1a742d')],
  ['starlit-vows', 'Starlit Vows', 'wedding', 1650, 5999, photo('1444703686981-a3abbc4d4fe3')],
  ['lotus-lullaby', 'Lotus Lullaby', 'wedding', 1700, 4600, photo('1487530811176-3780de880c2d')],
  ['forever-and-always', 'Forever & Always', 'wedding', 949, 4999, photo('1460978812857-470ed1c77af0')],
  ['emerald-ever-after', 'Emerald Ever After', 'wedding', 1400, 2999, photo('1523438885200-e635ba2c371e')],
  ['midnight-emerald', 'Midnight Emerald', 'wedding', 1600, 5000, photo('1475070929565-c985b496cb9f')],
  ['swan-lake-sonnet', 'Swan Lake Sonnet', 'wedding', 1300, 6000, photo('1537633552985-df8429e8048b')],
  ['olive-branch-promise', 'Olive Branch Promise', 'wedding', 1300, 3500, photo('1519225421980-715cb0215aed')],
  ['violet-velvet-night', 'Violet Velvet Night', 'wedding', 1999, 5000, photo('1533109721025-d1ae7ee7c1e1')],
  ['gilded-gala', 'Gilded Gala', 'wedding', 949, 4999, photo('1583939003579-730e3918a45a')],
  ['marigold-mandap', 'Marigold Mandap', 'wedding', 1600, 2999, photo('1505932794465-147d1f1b2c97')],
  ['moonlit-promise', 'Moonlit Promise', 'wedding', 999, 7999, photo('1494774157365-9e04c6720e47')],
  ['royal-constellation', 'Royal Constellation', 'wedding', 1349, 7999, photo('1419242902214-272b3f66ee7a')],
  ['lavender-fields-forever', 'Lavender Fields Forever', 'wedding', 1249, 2999, photo('1462275646964-a0e3386b89fa')],
  ['fairytale-forest', 'Fairytale Forest', 'wedding', 1200, 2999, photo('1441974231531-c6227db76b6e')],
  ['golden-hour-hearts', 'Golden Hour Hearts', 'wedding', 800, 1999, photo('1470252649378-9c29740c9fa8')],
  ['sepia-sweethearts', 'Sepia Sweethearts', 'wedding', 750, 1999, photo('1507504031003-b417219a0fde')],
  ['crimson-kiss', 'Crimson Kiss', 'wedding', 999, 7999, photo('1530023367847-a683933f4172')],
  ['sacred-stars', 'Sacred Stars', 'wedding', 1299, 7999, photo('1465495976277-4387d4b0b4c6')],
  ['promise-in-pearl', 'Promise in Pearl', 'wedding', 899, 4999, photo('1515934751635-c81c6bc9a2d8')],
  ['crescent-blessings', 'Crescent Blessings', 'wedding', 1099, 7999, photo('1532712938310-34cb3982ef74')],
  ['mehr-and-moonlight', 'Mehr & Moonlight', 'wedding', 849, 7999, photo('1520854221256-17451cc331bf')],
  ['lilac-qubool', 'Lilac Qubool', 'wedding', 1249, 2999, photo('1525258946800-98cfd641d0de')],
  ['lamplight-love', 'Lamplight Love', 'wedding', 1249, 2999, photo('1469371670807-013ccf25f16a')],
  ['maharani-maroon', 'Maharani Maroon', 'wedding', 1400, 4999, photo('1511285560929-80b456fea0bc')],
  ['northern-lights-love', 'Northern Lights Love', 'wedding', 1049, 4999, photo('1557672172-298e090bd0f1')],
  ['rose-gold-reverie', 'Rose Gold Reverie', 'wedding', 1600, 2999, photo('1501901609772-df0848060b33')],
  // Engagement
  ['say-yes-in-scarlet', 'Say Yes in Scarlet', 'engagement', 1650, 5999, photo('1529634806980-85c3dd6d34ac')],
  ['ivory-promise-ring', 'Ivory Promise Ring', 'engagement', 850, 4999, photo('1502635385003-ee1e6a1a742d')],
  ['written-in-the-stars', 'Written in the Stars', 'engagement', 1650, 5999, photo('1444703686981-a3abbc4d4fe3')],
  ['lotus-promise', 'Lotus Promise', 'engagement', 1700, 4600, photo('1487530811176-3780de880c2d')],
  ['champagne-yes', 'Champagne Yes', 'engagement', 949, 4999, photo('1460978812857-470ed1c77af0')],
  ['emerald-sparkle', 'Emerald Sparkle', 'engagement', 1400, 2999, photo('1523438885200-e635ba2c371e')],
  ['midnight-proposal', 'Midnight Proposal', 'engagement', 1600, 5000, photo('1475070929565-c985b496cb9f')],
  ['two-swans-one-ring', 'Two Swans, One Ring', 'engagement', 1300, 6000, photo('1537633552985-df8429e8048b')],
  ['olive-you-forever', 'Olive You Forever', 'engagement', 1300, 3500, photo('1519225421980-715cb0215aed')],
  ['ultraviolet-yes', 'Ultraviolet Yes', 'engagement', 1999, 5000, photo('1533109721025-d1ae7ee7c1e1')],
  ['golden-ring-soiree', 'Golden Ring Soirée', 'engagement', 949, 4999, photo('1583939003579-730e3918a45a')],
  ['over-the-moon', 'Over the Moon', 'engagement', 999, 7999, photo('1494774157365-9e04c6720e47')],
  ['starry-solitaire', 'Starry Solitaire', 'engagement', 1349, 7999, photo('1419242902214-272b3f66ee7a')],
  ['golden-hour-proposal', 'Golden Hour Proposal', 'engagement', 800, 1999, photo('1470252649378-9c29740c9fa8')],
  ['vintage-ring-waltz', 'Vintage Ring Waltz', 'engagement', 750, 1999, photo('1507504031003-b417219a0fde')],
  ['red-hot-rendezvous', 'Red Hot Rendezvous', 'engagement', 999, 7999, photo('1530023367847-a683933f4172')],
  ['lantern-lit-promise', 'Lantern-Lit Promise', 'engagement', 1249, 2999, photo('1469371670807-013ccf25f16a')],
  ['royal-roka', 'Royal Roka', 'engagement', 1400, 4999, photo('1511285560929-80b456fea0bc')],
  ['glow-and-behold', 'Glow & Behold', 'engagement', 1049, 4999, photo('1557672172-298e090bd0f1')],
  // Birthday
  ['tiara-twinkle-party', 'Tiara Twinkle Party', 'birthday', 1499, 7999, photo('1464349095431-e9a21285b5f3')],
  ['confetti-pop-party', 'Confetti Pop Party', 'birthday', 899, 7999, photo('1530103862676-de8c9debad1d')],
  // Baptism
  ['little-lamb-blessing', 'Little Lamb Blessing', 'baptism', 949, 7999, photo('1544126592-807ade215a0b')],
  ['blessed-and-named', 'Blessed & Named', 'baptism', 799, 7999, photo('1519689680058-324335c77eba')],
  ['simply-blessed', 'Simply Blessed', 'baptism', 699, 7999, photo('1438032005730-c779502df39b')],
];

async function main() {
  console.log('Seeding started...');

  // 1. Seed Roles
  const rolesData = [
    { name: 'super_admin' },
    { name: 'user' },
    { name: 'client' },
  ];

  console.log('Seeding roles...');
  const seededRoles: any[] = [];
  for (const role of rolesData) {
    const r = await prisma.role.upsert({
      where: { name: role.name },
      update: {},
      create: role,
    });
    seededRoles.push(r);
  }

  // 2. Hash Password for Super Admin
  const superadminEmail = 'superadmin@example.com';
  const superadminUsername = 'superadmin';
  const hashedPassword = await bcrypt.hash('SuperAdminPassword123!', 10);

  // 3. Seed Super Admin User
  console.log('Seeding superadmin user...');
  const superAdminUser = await prisma.user.upsert({
    where: { email: superadminEmail },
    update: {
      password: hashedPassword,
      user_type: UserType.super_admin,
    },
    create: {
      name: 'Super Admin',
      email: superadminEmail,
      username: superadminUsername,
      password: hashedPassword,
      user_type: UserType.super_admin,
    },
  });

  // 4. Assign Super Admin Role to Super Admin User
  const superAdminRole = seededRoles.find((r) => r.name === 'super_admin');
  if (superAdminRole) {
    await prisma.userRole.upsert({
      where: {
        user_id_role_id: {
          user_id: superAdminUser.id,
          role_id: superAdminRole.id,
        },
      },
      update: {},
      create: {
        user_id: superAdminUser.id,
        role_id: superAdminRole.id,
      },
    });
  }

  // 5. Seed Event Types
  console.log('Seeding event types...');
  const eventTypesData = [
    { name: 'Birthday Party', identifier: 'birthday-party', description: 'Birthday celebrations' },
    { name: 'Wedding Ceremony', identifier: 'wedding-ceremony', description: 'Wedding celebrations' },
    { name: 'Corporate Event', identifier: 'corporate-event', description: 'Professional corporate events' },
    { name: 'Concert', identifier: 'concert', description: 'Music concert events' },
    { name: 'Engagement', identifier: 'engagement-ceremony', description: 'Engagement and ring ceremonies' },
    { name: 'Baptism', identifier: 'baptism-ceremony', description: 'Baptism and naming ceremonies' },
  ];
  const seededEventTypes: any[] = [];
  for (const et of eventTypesData) {
    const existing = await prisma.eventType.findFirst({
      where: { identifier: et.identifier, user_id: null },
    });
    if (!existing) {
      const res = await prisma.eventType.create({
        data: {
          name: et.name,
          identifier: et.identifier,
          description: et.description,
          user_id: null,
        },
      });
      seededEventTypes.push(res);
    } else {
      seededEventTypes.push(existing);
    }
  }

  // 6. Seed Fields
  console.log('Seeding fields...');
  const fieldsData = [
    { identifier: 'title', type: 'text' as const },
    { identifier: 'banner_image', type: 'image' as const },
    { identifier: 'event_date', type: 'date' as const },
    { identifier: 'detailed_description', type: 'long_text' as const },
    { identifier: 'venue_location', type: 'location' as const },
    { identifier: 'spouse_1', type: 'text' as const },
    { identifier: 'spouse_2', type: 'text' as const },
    { identifier: 'spouse_1_image', type: 'image' as const },
    { identifier: 'spouse_2_image', type: 'image' as const },
    { identifier: 'spouse_1_details', type: 'long_text' as const },
    { identifier: 'spouse_2_details', type: 'long_text' as const },
    { identifier: 'celebrant_name', type: 'text' as const },
    { identifier: 'celebrant_image', type: 'image' as const },
    { identifier: 'celebrant_details', type: 'long_text' as const },
    { identifier: 'ceremony_time', type: 'text' as const },
    { identifier: 'ceremony_address', type: 'location' as const },
    { identifier: 'reception_time', type: 'text' as const },
    { identifier: 'reception_address', type: 'location' as const },
    { identifier: 'gallery_image_1', type: 'image' as const },
    { identifier: 'gallery_image_2', type: 'image' as const },
    { identifier: 'gallery_image_3', type: 'image' as const },
    { identifier: 'youtube_video_id', type: 'text' as const },
    { identifier: 'dress_code', type: 'text' as const },
    { identifier: 'rsvp_phone', type: 'text' as const },
    { identifier: 'background_image', type: 'image' as const },
    { identifier: 'background_music', type: 'text' as const },
  ];
  const seededFields: any[] = [];
  for (const f of fieldsData) {
    const res = await prisma.field.upsert({
      where: { identifier: f.identifier },
      update: {},
      create: f,
    });
    seededFields.push(res);
  }

  // 7. Seed Wedding Template
  console.log('Seeding Wedding Template...');
  const weddingEventType = seededEventTypes.find((et) => et.identifier === 'wedding-ceremony');
  if (weddingEventType) {
    const weddingTemplate = await prisma.template.upsert({
      where: { slug: 'wedding-classic' },
      update: {
        event_type_id: weddingEventType.id,
        name: 'Garden Party Vows',
        code: 'WEDD',
        price: 49.99,
        view_page: 'wedding-template',
        status: 'active',
      },
      create: {
        event_type_id: weddingEventType.id,
        name: 'Garden Party Vows',
        view_page: 'wedding-template',
        slug: 'wedding-classic',
        code: 'WEDD',
        price: 49.99,
        status: 'active',
        preview_image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500&auto=format&fit=crop&q=60',
      },
    });

    console.log('Linking fields to Wedding Template...');
    for (const field of seededFields.filter((f) => CLASSIC_FIELDS.includes(f.identifier))) {
      const existingLink = await prisma.templateField.findUnique({
        where: {
          template_id_field_id: {
            template_id: weddingTemplate.id,
            field_id: field.id,
          },
        },
      });

      if (!existingLink) {
        await prisma.templateField.create({
          data: {
            template_id: weddingTemplate.id,
            field_id: field.id,
          },
        });
      }
    }
  }

  // 8. Seed invitation templates (slug = admin TEMPLATE_REGISTRY key = view_page)
  console.log(`Seeding ${INVITE_TEMPLATES.length} invitation templates...`);
  const fieldIdByIdentifier = new Map(seededFields.map((f) => [f.identifier, f.id]));
  for (const [slug, name, category, price, strikethrough_price, preview_image] of INVITE_TEMPLATES) {
    const eventType = seededEventTypes.find((et) => et.identifier === CATEGORY_EVENT_TYPE[category]);
    const data = {
      event_type_id: eventType.id,
      name,
      code: slug.toUpperCase(),
      price,
      strikethrough_price,
      preview_image,
      view_page: slug,
      status: 'active' as const,
    };
    const template = await prisma.template.upsert({ where: { slug }, update: data, create: { ...data, slug } });
    await prisma.templateField.createMany({
      data: CATEGORY_FIELDS[category].map((identifier) => ({
        template_id: template.id,
        field_id: fieldIdByIdentifier.get(identifier),
      })),
      skipDuplicates: true,
    });
  }

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
