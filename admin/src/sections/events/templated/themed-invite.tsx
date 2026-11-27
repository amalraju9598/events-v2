import type { ReactNode } from 'react';

import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';

// ----------------------------------------------------------------------

export type InviteCategory = 'wedding' | 'engagement' | 'birthday' | 'baptism';

export type InviteDesign = {
  layout: 'classic' | 'framed' | 'split';
  colors: { bg: string; surface: string; text: string; accent: string; muted: string }; // 6-digit hex
  fonts: { script: string; body: string }; // Google Fonts family names
  ornament: string;
  image: string;
};

type FieldValue = { value: string; field: { identifier: string } };

type Props = {
  design: InviteDesign;
  category: InviteCategory;
  event: { name: string; description: string | null; event_date: string; start_date: string };
  fields: FieldValue[];
};

const COPY: Record<
  InviteCategory,
  { kicker: string; tagline: string; people: string; first: string; second: string; countdown: string; closing: string }
> = {
  wedding: {
    kicker: 'Together with their families',
    tagline: 'are getting married',
    people: 'The Happy Couple',
    first: 'Wedding Ceremony',
    second: 'Reception',
    countdown: 'Counting down to forever',
    closing: 'Your presence is the greatest gift',
  },
  engagement: {
    kicker: 'Join us to celebrate',
    tagline: 'are getting engaged',
    people: 'The Couple',
    first: 'Ring Ceremony',
    second: 'Engagement Party',
    countdown: 'Counting down to the big yes',
    closing: 'Come celebrate the beginning of forever',
  },
  birthday: {
    kicker: 'Join us to celebrate',
    tagline: 'Birthday Celebration',
    people: 'The Birthday Star',
    first: 'Birthday Party',
    second: 'Dinner',
    countdown: 'Counting down to cake time',
    closing: 'It won’t be a party without you',
  },
  baptism: {
    kicker: 'With joyful hearts, join us for the',
    tagline: 'Holy Baptism',
    people: 'Our Little Blessing',
    first: 'Baptism Service',
    second: 'Lunch Reception',
    countdown: 'Counting down to the blessed day',
    closing: 'Thank you for blessing our family',
  },
};

const fmtDate = (value: string) => {
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
};

const mapUrl = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

// Accepts a bare video id or any common YouTube URL.
const youtubeId = (value: string) => value.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/)?.[1] || value;

function useCountdown(target: string) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const diff = Math.max(0, new Date(target).getTime() - now) || 0;
  return [
    [Math.floor(diff / 864e5), 'Days'],
    [Math.floor(diff / 36e5) % 24, 'Hours'],
    [Math.floor(diff / 6e4) % 60, 'Minutes'],
    [Math.floor(diff / 1e3) % 60, 'Seconds'],
  ] as const;
}

// Defined outside the component so the 1s countdown re-render doesn't remount sections (and reload the video iframe).
function Section({ bg, title, script, accent, children }: { bg: string; title: string; script: string; accent: string; children: ReactNode }) {
  return (
    <Box component="section" sx={{ bgcolor: bg, py: { xs: 7, md: 10 }, px: 3, textAlign: 'center' }}>
      <Box sx={{ fontFamily: script, fontSize: { xs: '2.4rem', md: '3.2rem' }, color: accent, mb: 4, lineHeight: 1.2 }}>
        {title}
      </Box>
      {children}
    </Box>
  );
}

// ----------------------------------------------------------------------

export function ThemedInvite({ design, category, event, fields }: Props) {
  const f = (id: string) => fields.find((x) => x.field.identifier === id)?.value?.trim() || '';
  const { colors: c, layout, ornament } = design;
  const script = `'${design.fonts.script}', cursive`;
  const copy = COPY[category];
  const isCouple = category === 'wedding' || category === 'engagement';

  const people = (
    isCouple
      ? [
          { name: f('spouse_1'), image: f('spouse_1_image'), details: f('spouse_1_details') },
          { name: f('spouse_2'), image: f('spouse_2_image'), details: f('spouse_2_details') },
        ]
      : [{ name: f('celebrant_name'), image: f('celebrant_image'), details: f('celebrant_details') }]
  ).filter((p) => p.name);
  const names = people.map((p) => p.name).join(' & ') || event.name;

  const targetDate = f('event_date') || event.event_date;
  const dateLabel = fmtDate(targetDate);
  const countdown = useCountdown(targetDate);
  const banner = f('banner_image') || design.image;
  const intro = f('detailed_description') || event.description || '';
  const venues = [
    { label: copy.first, time: f('ceremony_time'), address: f('ceremony_address') || f('venue_location') },
    { label: copy.second, time: f('reception_time'), address: f('reception_address') },
  ].filter((v) => v.time || v.address);
  const gallery = ['gallery_image_1', 'gallery_image_2', 'gallery_image_3'].map(f).filter(Boolean);
  const video = f('youtube_video_id');
  const dressCode = f('dress_code');
  const rsvpPhone = f('rsvp_phone').replace(/\D/g, '');

  const sectionProps = { script, accent: c.accent };
  const divider = <Box sx={{ color: c.accent, fontSize: 28, my: 2 }}>{ornament}</Box>;

  const heroText = (
    <>
      <Box sx={{ letterSpacing: 4, textTransform: 'uppercase', fontSize: 12, color: c.muted }}>{copy.kicker}</Box>
      <Box sx={{ fontFamily: script, fontSize: { xs: '3rem', md: '4.5rem' }, lineHeight: 1.15, color: c.accent, my: 2 }}>
        {names}
      </Box>
      <Box sx={{ letterSpacing: 3, textTransform: 'uppercase', fontSize: 15 }}>{copy.tagline}</Box>
      {divider}
      <Box sx={{ fontSize: 18 }}>{dateLabel}</Box>
    </>
  );

  const heroes = {
    classic: (
      <Box
        sx={{
          minHeight: { xs: 560, md: 680 },
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          p: 3,
          backgroundImage: `linear-gradient(${c.bg}99, ${c.bg}e6), url(${banner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {heroText}
      </Box>
    ),
    framed: (
      <Box sx={{ p: { xs: 2, md: 4 } }}>
        <Box
          sx={{
            border: `1px solid ${c.accent}`,
            outline: `1px solid ${c.accent}`,
            outlineOffset: '6px',
            m: '8px',
            p: { xs: 3, md: 6 },
            textAlign: 'center',
          }}
        >
          <Box
            component="img"
            src={banner}
            alt=""
            sx={{
              width: { xs: 200, md: 260 },
              height: { xs: 260, md: 340 },
              objectFit: 'cover',
              borderRadius: '999px 999px 0 0',
              border: `3px solid ${c.accent}`,
              mb: 3,
            }}
          />
          {heroText}
        </Box>
      </Box>
    ),
    split: (
      <Box sx={{ display: 'grid', gridTemplateColumns: { md: '1fr 1fr' }, bgcolor: c.surface }}>
        <Box
          sx={{
            minHeight: { xs: 320, md: 600 },
            backgroundImage: `url(${banner})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            p: { xs: 4, md: 6 },
          }}
        >
          {heroText}
        </Box>
      </Box>
    ),
  };

  const button = (href: string, label: string) => (
    <Box
      component="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      sx={{
        display: 'inline-block',
        mt: 2,
        px: 3,
        py: 1,
        border: `1px solid ${c.accent}`,
        borderRadius: 99,
        color: c.accent,
        textDecoration: 'none',
        letterSpacing: 2,
        textTransform: 'uppercase',
        fontSize: 12,
        '&:hover': { bgcolor: c.accent, color: c.bg },
      }}
    >
      {label}
    </Box>
  );

  return (
    <Box
      sx={{ bgcolor: c.bg, color: c.text, fontFamily: `'${design.fonts.body}', serif`, width: '100%', overflowX: 'hidden' }}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=${design.fonts.script.replace(/ /g, '+')}&family=${design.fonts.body.replace(/ /g, '+')}&display=swap');`}
      </style>

      {heroes[layout]}

      {intro && (
        <Box sx={{ bgcolor: c.surface, py: { xs: 7, md: 9 }, px: 3, textAlign: 'center' }}>
          {divider}
          <Box sx={{ maxWidth: 620, mx: 'auto', fontSize: 18, lineHeight: 1.9 }}>{intro}</Box>
        </Box>
      )}

      <Section bg={c.bg} title={copy.countdown} {...sectionProps}>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: { xs: 1.5, md: 3 }, flexWrap: 'wrap' }}>
          {countdown.map(([value, label]) => (
            <Box key={label} sx={{ minWidth: 72, p: 1.5, border: `1px solid ${c.accent}`, borderRadius: 2, bgcolor: c.surface }}>
              <Box sx={{ fontSize: 32, fontWeight: 600, color: c.accent }}>{String(value).padStart(2, '0')}</Box>
              <Box sx={{ fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: c.muted }}>{label}</Box>
            </Box>
          ))}
        </Box>
      </Section>

      {people.length > 0 && (
        <Section bg={c.surface} title={copy.people} {...sectionProps}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { sm: people.length > 1 ? '1fr 1fr' : '1fr' },
              gap: 5,
              maxWidth: 720,
              mx: 'auto',
            }}
          >
            {people.map((p) => (
              <Box key={p.name}>
                {p.image && (
                  <Box
                    component="img"
                    src={p.image}
                    alt={p.name}
                    sx={{ width: 180, height: 180, borderRadius: '50%', objectFit: 'cover', border: `4px solid ${c.accent}`, mb: 2 }}
                  />
                )}
                <Box sx={{ fontFamily: script, fontSize: '2.4rem', color: c.accent }}>{p.name}</Box>
                <Box sx={{ color: c.muted, mt: 1 }}>{p.details}</Box>
              </Box>
            ))}
          </Box>
        </Section>
      )}

      {venues.length > 0 && (
        <Section bg={c.bg} title="When & Where" {...sectionProps}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { sm: `repeat(${venues.length}, 1fr)` }, gap: 3, maxWidth: 760, mx: 'auto' }}>
            {venues.map((v) => (
              <Box key={v.label} sx={{ p: 4, border: `1px solid ${c.accent}55`, borderRadius: 2, bgcolor: c.surface }}>
                <Box sx={{ letterSpacing: 3, textTransform: 'uppercase', fontSize: 13, color: c.accent, mb: 2 }}>{v.label}</Box>
                <Box sx={{ fontSize: 17 }}>{dateLabel}</Box>
                {v.time && <Box sx={{ color: c.muted, mt: 0.5 }}>{v.time}</Box>}
                {v.address && (
                  <>
                    <Box sx={{ mt: 2 }}>{v.address}</Box>
                    {button(mapUrl(v.address), 'View Map')}
                  </>
                )}
              </Box>
            ))}
          </Box>
        </Section>
      )}

      {gallery.length > 0 && (
        <Section bg={c.surface} title="Moments" {...sectionProps}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { sm: `repeat(${gallery.length}, 1fr)` }, gap: 2, maxWidth: 820, mx: 'auto' }}>
            {gallery.map((src) => (
              <Box key={src} component="img" src={src} alt="" sx={{ width: 1, height: 260, objectFit: 'cover', borderRadius: 2 }} />
            ))}
          </Box>
        </Section>
      )}

      {video && (
        <Section bg={c.bg} title="Watch Our Story" {...sectionProps}>
          <Box sx={{ maxWidth: 760, mx: 'auto', position: 'relative', pt: '56.25%' }}>
            <Box
              component="iframe"
              src={`https://www.youtube.com/embed/${youtubeId(video)}`}
              title="Invitation video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              sx={{ position: 'absolute', inset: 0, width: 1, height: 1, border: 0, borderRadius: 2 }}
            />
          </Box>
        </Section>
      )}

      {dressCode && (
        <Section bg={c.surface} title="Dress Code" {...sectionProps}>
          <Box sx={{ fontSize: 18 }}>{dressCode}</Box>
        </Section>
      )}

      {rsvpPhone && (
        <Section bg={c.bg} title="Kindly RSVP" {...sectionProps}>
          <Box sx={{ color: c.muted }}>Let us know you&apos;re coming</Box>
          {button(`https://wa.me/${rsvpPhone}?text=${encodeURIComponent(`Count me in for ${names}! 🎉`)}`, 'RSVP on WhatsApp')}
        </Section>
      )}

      <Box sx={{ bgcolor: c.surface, py: 8, px: 3, textAlign: 'center' }}>
        <Box sx={{ fontFamily: script, fontSize: '2.6rem', color: c.accent }}>{names}</Box>
        {divider}
        <Box sx={{ color: c.muted, fontStyle: 'italic' }}>{copy.closing}</Box>
      </Box>
    </Box>
  );
}

export const withDesign = (design: InviteDesign, category: InviteCategory) =>
  function DesignedInvite(props: Omit<Props, 'design' | 'category'>) {
    return <ThemedInvite design={design} category={category} {...props} />;
  };
