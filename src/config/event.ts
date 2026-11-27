export interface ExperienceItem {
  id: string;
  title: string;
  description: string;
  icon:
    | "flame"
    | "music"
    | "sparkles"
    | "book"
    | "heart"
    | "utensils";
  badge?: string;
}

export interface ScheduleStep {
  step: number;
  title: string;
  timeOrTag: string;
  description: string;
  icon:
    | "flame"
    | "lotus"
    | "users"
    | "video"
    | "music"
    | "flower"
    | "mic"
    | "utensils";
}

export interface GallerySlot {
  id: string;
  baseFilename: string;
  title: string;
  category: "Bhajan Clubbing" | "Spiritual Discourses" | "Cultural & Seva";
  caption: string;
  aspect: "wide" | "tall" | "square";
  fallbackImage?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://celebration.sciencedivine.org";

export const EVENT_CONFIG = {
  honoree: "Sadguru Sakshi Shree",
  title: "Birthday Celebration 2026",
  subtitle: "A Day of Love, Joy & Celebration",
  heroDescription:
    "Join us for a beautiful celebration of togetherness, devotion, music, wisdom and gratitude on the special occasion of the birthday of Sadguru Sakshi Shree.",
  dateDisplay: "13 December 2026",
  isoStartDate: "2026-12-13T09:30:00+05:30",
  isoEndDate: "2026-12-13T17:00:00+05:30",
  startTime: "9:30 AM",
  festivalName: "Shiksha Sewa Sankalp Mahotsav",
  venueName: "Siddha Sudarshan Sakshi Dham",
  venueLocation: "Siddha Sudarshan Sakshi Dham, Ghaziabad",
  venueAddress:
    "8/9, Avantika Road, Chiranjiv Vihar, Shastri Nagar, Ghaziabad, Uttar Pradesh 201002",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Siddha+Sudarshan+Sakshi+Dham+8%2F9+Avantika+Road+Chiranjiv+Vihar+Ghaziabad",
  organiser: "Science Divine Foundation",
  mainWebsiteUrl: "https://sciencedivine.org/",
  contactPhone: "+91 74281 40910",
  contactPhoneHref: "tel:+917428140910",
  whatsappHref:
    "https://wa.me/917428140910?text=Jai%20Gurudev%2C%20I%20would%20like%20to%20know%20more%20about%20Sadguru%20Sakshi%20Shree%20Birthday%20Celebration%202026.",
  entryNote: "Free Entry • Limited Passes Available",
  bhajanArtist: "Arjun Bhowmick & Band",
} as const;

export const LOVE_AND_JOY_PARAGRAPHS = [
  "Some days are more than just dates on a calendar. They become beautiful memories that stay with us forever.",
  "The birthday celebration of Sadguru Sakshi Shree is one such special occasion — a day to come together, express our gratitude, experience joy and create unforgettable moments with our loved ones.",
  "From the auspicious morning Aarti and delightful cultural performances by our school children to the joyful experience of Bhajan Clubbing, inspiring discourses, blessings and Prasad, every moment of this celebration is designed to bring us closer through love, happiness and togetherness.",
  "Come with your family and friends and be a part of this memorable celebration.",
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "morning-aarti",
    title: "Morning Aarti",
    badge: "9:30 AM",
    description:
      "Begin the celebration with an auspicious Aarti and a peaceful, uplifting atmosphere.",
    icon: "flame",
  },
  {
    id: "cultural-performances",
    title: "Cultural Performances",
    badge: "Student Showcase",
    description:
      "Enjoy heartwarming cultural performances by the talented children of our school, showcasing their creativity, dedication and enthusiasm.",
    icon: "sparkles",
  },
  {
    id: "bhajan-clubbing",
    title: "Bhajan Clubbing",
    badge: "Live with Arjun Bhowmick",
    description:
      "Experience the joy of devotional music in a vibrant and uplifting atmosphere. Celebrate through melodies, rhythm and the collective energy of everyone coming together.",
    icon: "music",
  },
  {
    id: "spiritual-discourses",
    title: "Spiritual Discourses",
    badge: "Wisdom Session",
    description:
      "Listen to the inspiring words of Sadguru Sakshi Shree and discover meaningful insights for a more aware and fulfilling life.",
    icon: "book",
  },
  {
    id: "blessings-of-gurudev",
    title: "Blessings of Gurudev",
    badge: "Ashirvaad",
    description:
      "Receive the blessings of Gurudev and cherish a special moment of connection and gratitude.",
    icon: "heart",
  },
  {
    id: "prasad-gathering",
    title: "Prasad & Community Gathering",
    badge: "Annapurna Sewa",
    description:
      "Conclude the celebration with Prasad and the warmth of sharing a meal together as one community.",
    icon: "utensils",
  },
];

// Matches the clean 8-step Programme Schedule structure paired with celebration details
export const PROGRAMME_SCHEDULE: ScheduleStep[] = [
  {
    step: 1,
    title: "Aarti",
    timeOrTag: "9:30 AM • Morning Aarti",
    description: "Begin the day with an auspicious and peaceful Aarti.",
    icon: "flame",
  },
  {
    step: 2,
    title: "Shiv Vandana",
    timeOrTag: "Sacred Invocation",
    description:
      "Seek divine grace with soulful Vedic chanting and devotional invocation.",
    icon: "lotus",
  },
  {
    step: 3,
    title: "Student Cultural Programme",
    timeOrTag: "School Showcase",
    description:
      "Enjoy special cultural performances by the talented children of our school.",
    icon: "users",
  },
  {
    step: 4,
    title: "Har Ghar Shiksha Video",
    timeOrTag: "Foundation Mission",
    description:
      "Witness inspiring stories from Science Divine Foundation's education and meditation initiatives.",
    icon: "video",
  },
  {
    step: 5,
    title: "Bhajan Clubbing",
    timeOrTag: "Live Musical Devotion",
    description:
      "Celebrate the joy of devotional music and togetherness with Arjun Bhowmick and band.",
    icon: "music",
  },
  {
    step: 6,
    title: "Malyarpan",
    timeOrTag: "Offering of Gratitude",
    description:
      "A heartfelt moment of floral tribute, reverence, and collective gratitude.",
    icon: "flower",
  },
  {
    step: 7,
    title: "Guruji's Speech",
    timeOrTag: "Spiritual Discourses",
    description:
      "Experience the wisdom and inspiring message of Sadguru Sakshi Shree.",
    icon: "mic",
  },
  {
    step: 8,
    title: "Lunch & Ashirvaad",
    timeOrTag: "Blessings & Prasad",
    description:
      "Receive Gurudev's blessings and share the warmth of community Prasad together.",
    icon: "utensils",
  },
];

export const ABOUT_PILLARS = [
  {
    title: "Sound Body",
    description:
      "Cultivating physical vitality through yoga, breathwork, and mindful daily living.",
  },
  {
    title: "Sound Mind",
    description:
      "Attaining inner stillness and clarity through Sakshi Bhav meditation and awareness.",
  },
  {
    title: "Self-Realization",
    description:
      "Living with love, wisdom, and joyful balance — Bheetar se Sanyaas, Bahar se Sansaar.",
  },
];

export const GALLERY_SLOTS: GallerySlot[] = [
  {
    id: "glimpse-1",
    baseFilename: "glimpse-1",
    title: "Live Bhajan Clubbing Atmosphere",
    category: "Bhajan Clubbing",
    caption:
      "Devotees united in rhythm, melody, and collective joy during Bhajan Clubbing.",
    aspect: "wide",
    fallbackImage: "/images/bhajan-clubbing.jpg",
  },
  {
    id: "glimpse-2",
    baseFilename: "glimpse-2",
    title: "Divine Discourse by Sadguru Sakshi Shree",
    category: "Spiritual Discourses",
    caption:
      "Moments of stillness, wisdom, and inner awakening in Gurudev's presence.",
    aspect: "tall",
  },
  {
    id: "glimpse-3",
    baseFilename: "glimpse-3",
    title: "Morning Aarti & Sacred Lamps",
    category: "Cultural & Seva",
    caption:
      "Hundreds of devotees gathering in prayer as lamps illuminate Sakshi Dham.",
    aspect: "square",
  },
  {
    id: "glimpse-4",
    baseFilename: "glimpse-4",
    title: "Har Ghar Shiksha Cultural Performances",
    category: "Cultural & Seva",
    caption:
      "School children presenting inspiring music, dance, and skits with pure devotion.",
    aspect: "square",
  },
  {
    id: "glimpse-5",
    baseFilename: "glimpse-5",
    title: "Community Meditation & Sakshi Sadhna",
    category: "Spiritual Discourses",
    caption:
      "Experiencing deep inner peace and joyful witness consciousness together.",
    aspect: "wide",
  },
  {
    id: "glimpse-6",
    baseFilename: "glimpse-6",
    title: "Prasad & Annapurna Sewa Gathering",
    category: "Cultural & Seva",
    caption:
      "Sharing warm meals, gratitude, and heartfelt connections as one spiritual family.",
    aspect: "square",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Can I attend the celebration with my family?",
    answer:
      "Yes! You are warmly welcome to attend the celebration with your family and friends.",
  },
  {
    question: "What time does the programme begin?",
    answer:
      "The celebration begins at 9:30 AM with the morning Aarti.",
  },
  {
    question: "Is registration required?",
    answer:
      "We request all attendees to complete their registration through the official event landing page so that we can plan the arrangements accordingly.",
  },
  {
    question: "Will Prasad be served?",
    answer: "Yes, Prasad will be served as part of the celebration.",
  },
  {
    question: "Where will the event take place?",
    answer: `The celebration will be held at ${EVENT_CONFIG.venueName}. You can find the complete address (${EVENT_CONFIG.venueAddress}) and Google Maps location on this page.`,
  },
  {
    question: "Will the complete event schedule be available?",
    answer:
      "Yes, the detailed programme schedule will be shared with registered attendees closer to the event.",
  },
];
