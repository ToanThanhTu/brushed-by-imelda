/**
 * Creates the starting content: every singleton plus the service menu.
 *
 *   pnpm seed
 *
 * Uses createIfNotExists, so it is safe to re-run and never overwrites Imelda's edits.
 * Anything in [square brackets] is an unconfirmed fact for Imelda to replace; a production
 * build of the website refuses to deploy while any remain.
 */
import { getCliClient } from 'sanity/cli'

import { PLACEHOLDER_WHATSAPP_NUMBER, SINGLETON_IDS } from '../src/lib/constants'

const client = getCliClient({ apiVersion: '2026-11-01' })

const key = (): string => Math.random().toString(36).slice(2, 12)

const textItems = (items: [title: string, text: string][]) =>
  items.map(([title, text]) => ({ _key: key(), _type: 'textItem', title, text }))

const intro = (eyebrow: string, heading: string) => ({ eyebrow, heading })

const sectionIntro = (eyebrow: string, heading: string) => ({
  _type: 'sectionIntro',
  ...intro(eyebrow, heading),
})

const pageHero = (eyebrow: string, title: string, lead: string) => ({
  _type: 'pageHero',
  eyebrow,
  title,
  lead,
})

type ServiceType = 'makeup' | 'hair' | 'hairAndMakeup'

const service = (
  name: string,
  description: string,
  serviceType: ServiceType,
  duration: string,
  price = '[PRICE]',
) => ({ _key: key(), _type: 'serviceItem', name, description, serviceType, duration, price })

/** Valid LexoRank values, in order, for the drag-to-reorder lists. */
const rank = (index: number): string => `0|${String.fromCharCode(97 + index)}00000:`

const documents = [
  {
    _id: SINGLETON_IDS.siteSettings,
    _type: 'siteSettings',
    brandPrefix: 'Brushed by',
    artistName: 'Imelda',
    descriptor: 'Hair & makeup artist',
    tagline:
      'Bridal and occasion hair and makeup across Sydney. Skin-first artistry for every age and every skin tone.',
    topline: 'Now booking 2027 weddings  /  Hair & makeup across Sydney',
    cta: {
      eyebrow: 'Weddings, events & celebrations',
      heading: "Let's talk about your *date*",
      text: "Tell me about your day and I'll come back with availability, a quote and a few ideas.",
    },
    whatsappEnabled: true,
    whatsappNumber: PLACEHOLDER_WHATSAPP_NUMBER,
    instagramEnabled: true,
    instagramHandle: 'brushedbyimelda',
    replyTime: '[24 hours]',
    city: 'Sydney',
    region: 'NSW',
    serviceAreas: ['[The Sydney suburbs or regions you cover]'],
    travelNote: '[Further afield and destination weddings on request]',
    availability: [
      {
        _key: key(),
        _type: 'labelValue',
        label: 'Weddings & events',
        value: '[7 days, by booking]',
      },
      { _key: key(), _type: 'labelValue', label: 'Earliest start', value: '[05:30]' },
    ],
    defaultSeo: {
      _type: 'seo',
      title: 'Bridal Hair & Makeup Artist in Sydney',
      description:
        'Bridal, bridal party, mature and occasion hair and makeup across Sydney. Skin-first artistry for every age and every skin tone.',
    },
  },
  {
    _id: SINGLETON_IDS.homePage,
    _type: 'homePage',
    hero: {
      eyebrow: 'Hair & makeup artist / Sydney',
      title: 'Beauty that still looks like *you*.',
      lead: 'Bridal, occasion and mature hair and makeup, built around your skin, your features and your day.',
    },
    statement:
      'The best hair and makeup is felt more than it is seen: skin that glows, hair that holds, and a face you still recognise in the *mirror*.',
    servicesSection: sectionIntro('Services', 'Made for your *moment*'),
    experienceSection: {
      ...intro('The experience', 'In the chair, *step by step*'),
      steps: textItems([
        [
          'Consult',
          'We talk through your skin, your hair, your outfit and the feeling you want to have.',
        ],
        [
          'Prepare',
          'Skin and hair prep tailored to you, so everything that follows sits smoothly and lasts.',
        ],
        [
          'Create',
          'Your look, built in layers, checked in daylight and adjusted until it feels right.',
        ],
        ['Finish', 'Set to last, with a touch-up plan so you never have to think about it.'],
      ]),
    },
    inclusiveSection: {
      ...intro('Every age, every skin tone', 'A kit built for *everyone*'),
      body: 'Foundations, concealers and powders across the full range of shades and undertones, with lightweight textures for mature skin that sit softly and never settle into lines.',
      points: [
        'Shades and undertones matched to your skin, not the other way round',
        'Lightweight, skin-first formulas for mature and sensitive skin',
        'Styling for every hair type and texture',
      ],
    },
    artistSection: {
      ...intro(
        'Meet the artist',
        "Hello, I'm Imelda. I make people feel like the *best version* of themselves.",
      ),
      body: '[A few sentences in your own words: how long you have been doing hair and makeup, who you love working with, and what clients can expect from you.]',
    },
    recentWorkSection: sectionIntro('Portfolio', 'Recent *faces*'),
    testimonialsSection: sectionIntro('Kind words', 'From brides & *clients*'),
  },
  {
    _id: SINGLETON_IDS.aboutPage,
    _type: 'aboutPage',
    hero: pageHero(
      'About the artist',
      'The hands behind the *brush*',
      'Skin-first hair and makeup for weddings and celebrations, created with care and a calm, unhurried pace.',
    ),
    storySection: {
      ...intro(
        'My story',
        "I'm Imelda, and I believe beauty should feel like a *quiet confidence*.",
      ),
      body: [
        '[How you began: what drew you to hair and makeup, and how long you have been doing it.]',
        '[What Brushed by Imelda is about: a small, personal service where every client gets your full attention.]',
        '[A personal detail clients would enjoy knowing.]',
      ].join('\n\n'),
    },
    philosophySection: {
      ...intro('Philosophy', 'What I *believe*'),
      values: textItems([
        [
          'Skin first',
          'Healthy, prepped skin is the base of every look. Less product, better result.',
        ],
        [
          'Enhance, never mask',
          'You should look in the mirror and recognise yourself, only more luminous, at any age.',
        ],
        [
          'Calm on the day',
          'Timings planned to the minute, so your morning feels like the best part.',
        ],
      ]),
    },
    onLocationSection: {
      ...intro('On location', 'Wherever you *get ready*'),
      body: '[Where you work: your home, a hotel suite or the venue itself, across Sydney and further afield on request.]',
      points: [
        'Brushes cleaned and sanitised between every client',
        'Single-use mascara wands, sponges and lip applicators',
        'Foundations and concealers for every skin tone, undertone and type',
        '[The brands you love working with]',
      ],
    },
    credentialsSection: { ...intro('Training', 'Credentials & *experience*'), items: [] },
  },
  {
    _id: SINGLETON_IDS.servicesPage,
    _type: 'servicesPage',
    hero: pageHero(
      'Services',
      'Services & *pricing*',
      'Every booking includes a consultation and skin prep. Weddings receive a tailored quote once I know your date, location and party size.',
    ),
    extras: [
      { _key: key(), _type: 'priceLine', name: 'Travel to your location', price: '[PRICE / zone]' },
      { _key: key(), _type: 'priceLine', name: 'Early start (before [7:00])', price: '+[PRICE]' },
    ],
    policiesSection: {
      ...intro('Before you book', 'Good to *know*'),
      policies: textItems([
        [
          'Retainer',
          'A non-refundable retainer of [AMOUNT] secures your date and comes off your final balance.',
        ],
        [
          'Changes & cancellations',
          'Occasion bookings can be moved with [48 hours] notice. Wedding dates follow the terms in your booking agreement.',
        ],
        [
          'Travel & early starts',
          'I travel to homes, hotels and venues. Travel and early-start fees are confirmed in your quote.',
        ],
        [
          'Skin & allergies',
          'Let me know about sensitivities or allergies when you book. A patch test can be arranged before your date.',
        ],
      ]),
    },
  },
  {
    _id: SINGLETON_IDS.galleryPage,
    _type: 'galleryPage',
    hero: pageHero(
      'Portfolio',
      'Recent *faces*',
      'Brides, bridal parties and celebrations. Every look is made for the person wearing it, so treat these as a starting point.',
    ),
    instagramSection: {
      ...intro('Instagram', 'Follow along on *Instagram*'),
      body: 'Fresh looks and behind the scenes from weddings and celebrations.',
    },
  },
  {
    _id: SINGLETON_IDS.contactPage,
    _type: 'contactPage',
    hero: pageHero(
      'Enquiries',
      "Let's talk about your *date*",
      "Share a few details and I'll reply personally with availability and a quote.",
    ),
    formNote: '[Weddings are confirmed with a signed agreement and retainer.]',
    bookingSection: {
      ...intro('How booking works', 'Three simple *steps*'),
      steps: textItems([
        [
          'Enquire',
          'Send your date, location and the look you have in mind, on WhatsApp or Instagram.',
        ],
        [
          'Consult & trial',
          'We confirm the details, secure your date and perfect your hair and makeup at a trial.',
        ],
        ['Your day', 'I arrive early, set up quietly and you simply sit back.'],
      ]),
    },
    faqSection: {
      ...intro('Questions', 'Frequently *asked*'),
      items: [
        [
          'Do you travel to the venue?',
          'Yes. I come to you across [the Sydney areas you cover], whether that is your home, a hotel or the venue. Travel is quoted on distance, and destination weddings are welcome on request.',
        ],
        [
          'Do I need a bridal trial?',
          'I always recommend one. It is relaxed time to try ideas for both hair and makeup, test how long everything lasts and make sure you feel completely like yourself.',
        ],
        [
          'How far ahead should I book?',
          'Wedding dates often book [6 to 12 months] ahead, especially between October and April. Occasion bookings are usually fine [1 to 2 weeks] before.',
        ],
        [
          'Can I book hair only or makeup only?',
          '[Yes. Every service can be booked as hair only, makeup only or both, and bridal parties can mix and match.]',
        ],
        [
          'Do you do makeup for mothers of the bride and groom?',
          'Absolutely. I use lightweight, skin-first textures that sit softly on mature skin, never settle into lines and still look beautiful in photos.',
        ],
        [
          'Will it last all day?',
          'Skin prep, layering and setting are planned around your skin and the length of your day, and hair is set to hold through the dancing. I can stay for touch-ups too.',
        ],
        [
          'What if I have sensitive skin?',
          'Tell me when you enquire. I adapt products for sensitive and reactive skin and can arrange a patch test before your date.',
        ],
      ].map(([question, answer]) => ({ _key: key(), _type: 'faqItem', question, answer })),
    },
  },
  {
    _id: 'serviceCategory-bridal',
    _type: 'serviceCategory',
    orderRank: rank(0),
    title: 'Bridal',
    key: { _type: 'slug', current: 'bridal' },
    intro:
      'Every bridal booking begins with a trial, so your hair and makeup are perfected long before the day.',
    showOnHome: true,
    summary:
      'A calm, unhurried morning and a look that lasts from the first look to the last dance. Trial included.',
    startingPrice: 'from [PRICE]',
    hidden: false,
    items: [
      service(
        'Bridal trial',
        'A full run-through of your hair and makeup, with time to refine both.',
        'hairAndMakeup',
        '[2 hours]',
      ),
      service(
        'Wedding day hair & makeup',
        'Your finalised look, with lashes and a touch-up kit.',
        'hairAndMakeup',
        '[2 hours]',
      ),
      service(
        'Wedding day makeup only',
        'For brides with a hairstylist already booked.',
        'makeup',
        '[75 min]',
      ),
      service('Trial + wedding day', 'The complete bridal package.', 'hairAndMakeup', '2 sessions'),
      service(
        'Stay for touch-ups',
        'I stay through the ceremony and photos.',
        'hairAndMakeup',
        'per hour',
      ),
    ],
  },
  {
    _id: 'serviceCategory-bridal-party',
    _type: 'serviceCategory',
    orderRank: rank(1),
    title: 'Bridal party',
    key: { _type: 'slug', current: 'bridal-party' },
    intro:
      'Bridesmaids, mothers of the couple and guests, styled to sit beautifully beside the bride.',
    showOnHome: false,
    hidden: false,
    items: [
      service('Bridesmaid hair & makeup', 'Per person.', 'hairAndMakeup', '[75 min]'),
      service('Bridesmaid makeup', 'Per person.', 'makeup', '[45 min]'),
      service('Bridesmaid hair', 'Per person.', 'hair', '[45 min]'),
      service(
        'Flower girl',
        'A little shimmer and a pretty hairstyle.',
        'hairAndMakeup',
        '[30 min]',
      ),
    ],
  },
  {
    _id: 'serviceCategory-mature',
    _type: 'serviceCategory',
    orderRank: rank(2),
    title: 'Mature makeup',
    key: { _type: 'slug', current: 'mature-makeup' },
    intro:
      'For mothers of the bride and groom, and anyone who wants to look radiant rather than made up. Lightweight textures that move with your skin and never settle into lines.',
    showOnHome: true,
    summary:
      'For mothers of the couple and every guest who wants to look radiant, not made up. Lightweight textures that move with your skin.',
    startingPrice: 'from [PRICE]',
    hidden: false,
    items: [
      service(
        'Mother of the bride or groom: hair & makeup',
        'Soft, polished and comfortable all day.',
        'hairAndMakeup',
        '[90 min]',
      ),
      service(
        'Mother of the bride or groom: makeup',
        'Skin-first and lightweight.',
        'makeup',
        '[60 min]',
      ),
      service(
        'Mature occasion makeup',
        'For birthdays, anniversaries and celebrations.',
        'makeup',
        '[60 min]',
      ),
    ],
  },
  {
    _id: 'serviceCategory-occasion',
    _type: 'serviceCategory',
    orderRank: rank(3),
    title: 'Occasion',
    key: { _type: 'slug', current: 'occasion' },
    intro: 'For formals, birthdays, engagements and every evening worth dressing up for.',
    showOnHome: true,
    summary:
      'Soft glam or full glam for formals, birthdays, engagements and every evening worth dressing up for.',
    startingPrice: 'from [PRICE]',
    hidden: false,
    items: [
      service('Soft glam makeup', 'Fresh, glowing and polished.', 'makeup', '[60 min]'),
      service(
        'Full glam makeup',
        'Sculpted skin, defined eyes, a statement lip.',
        'makeup',
        '[75 min]',
      ),
      service('Hair styling', 'Soft waves, sleek blow-out or an updo.', 'hair', '[45 min]'),
      service('Hair & makeup', 'The full look.', 'hairAndMakeup', '[90 min]'),
      service(
        'Lashes',
        'Individual or strip lashes, added to any makeup.',
        'makeup',
        '+[10 min]',
        '+[PRICE]',
      ),
    ],
  },
]

async function seed(): Promise<void> {
  const transaction = client.transaction()
  // The documents differ in shape, so pin the generic rather than let TS infer it from the first.
  for (const document of documents) transaction.createIfNotExists<Record<string, unknown>>(document)
  await transaction.commit()
  console.log(`Seeded ${documents.length} documents (existing ones were left untouched).`)
}

seed().catch((error: unknown) => {
  console.error(error)
  process.exitCode = 1
})
