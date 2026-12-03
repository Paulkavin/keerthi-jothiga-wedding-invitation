// ✏️ Edit everything about the invitation here.
export interface WeddingEvent {
  id: 'reception' | 'marriage'
  label: string; title: string; tamilLabel?: string
  day: string; weekday: string; monthYear: string
  time: string; note?: string
  venue: string; location: string; mapUrl: string
}

const RECEPTION_MAP = 'https://maps.app.goo.gl/qoEZT9GVZa314Z539?g_st=aw'
const MARRIAGE_MAP = 'https://maps.app.goo.gl/7xabAUcD2YgeVzz4A'

export const wedding = {
  groom: 'Keerthirajan', bride: 'Jothiga', monogram: 'K&J',
  tagline: 'A Timeless Beginning',
  tamilTitle: 'திருமண அழைப்பிதழ்',
  dateLine: '13 & 14 December 2026',
  heroQuote: 'Some stories begin long before their beautiful beginning.',
  image: `${import.meta.env.BASE_URL}images/couple-illustration.png`,
  imageAlt: 'Illustration of Keerthirajan and Jothiga in traditional Tamil wedding attire',
  invitation: {
    blessing: 'வாழ்க வளமுடன்',
    heading: 'With joy & blessings',
    body: 'Together with our families, we warmly invite you to share in the happiness of the wedding of Keerthirajan and Jothiga. Your presence and blessings will make our celebrations complete.',
  },
  beginning: {
    eyebrow: 'A Beautiful Beginning',
    line: 'What time gently brought together, life now celebrates.',
    sub: 'A familiar journey, a beautiful forever.',
  },
  events: [
    {
      id: 'reception', label: 'Reception', title: 'Evening Reception', day: '13', weekday: 'Sunday', monthYear: 'December 2026',
      time: '7:00 PM – 10:00 PM', venue: 'Shree Sakthi Mahal', location: 'Veerampalayam, Idappadi', mapUrl: RECEPTION_MAP
    },
    {
      id: 'marriage', label: 'Marriage', tamilLabel: 'முகூர்த்தம்', title: 'Muhurtham', day: '14', weekday: 'Monday', monthYear: 'December 2026',
      time: '4:30 AM – 5:30 AM', note: 'Early morning · Before sunrise',
      venue: 'Shree Devagiri Amman Udanamar Prasanna Nanjundesawarar Thiru Kovil', location: 'Idappadi', mapUrl: MARRIAGE_MAP
    },
  ] as WeddingEvent[],
  breakfast: {
    eyebrow: 'Welcome & Breakfast', heading: 'Break bread with us',
    body: 'Following the marriage ceremony, you are warmly invited to join the couple and their families for Welcome & Breakfast.',
    venue: 'Shree Sakthi Mahal', location: 'Veerampalayam, Idappadi', mapUrl: RECEPTION_MAP,
  },
  countdown: {
    target: '2026-12-14T04:30:00+05:30', // Asia/Kolkata (IST, +05:30)
    heading: '14 December · 4:30 AM',
    doneMessage: 'Today, two lives become one. Thank you for your blessings.',
  },
  closing: {
    heading: 'Come, celebrate & bless',
    body: 'Your blessings are the most treasured gift as Keerthirajan and Jothiga begin this new chapter, surrounded by the people they love.',
    tamil: 'மணமக்களை வாழ்த்த வருக',
  },
  footer: {
    name: 'P.K',
    whatsapp: 'https://wa.me/918668177045?text=Hi%20P.K.%2C%20I%27m%20interested%20in%20creating%20an%20e-invitation%20or%20other%20digital%20services.%20Please%20share%20more%20details.',
  },
}
