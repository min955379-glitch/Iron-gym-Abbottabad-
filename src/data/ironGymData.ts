import type { IronGymFaqItem, IronGymGalleryItem, IronGymReview, IronGymZone } from '../types/ironGym';

export const IRON_GYM_PROFILE = {
  name: 'Iron Gym',
  city: 'Abbottabad, KPK',
  country: 'Pakistan',
  motto: 'Push harder. Grow stronger. Stay unstoppable.',
  tagline: 'Dedication, Discipline & Strength in Jadoon Colony',
  activeSince: '2019+',
  headCoach: 'Jahangir Bhai (Coach Jahangir)',
  phoneDisplay: '0310-9809394',
  phoneIntl: '+92 310 9809394',
  telHref: 'tel:+923109809394',
  whatsappHref: 'https://wa.me/923109809394',
  address: 'Murree Road, Jadoon Colony, Abbottabad, Khyber Pakhtunkhwa, Pakistan',
  landmark: 'Opposite MNAK Restaurant / Hotel & Orush CNG Station',
  coordinates: {
    lat: 34.1573038,
    lng: 73.2408844,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=34.1573038,73.2408844',
  },
  links: {
    facebook: 'https://www.facebook.com/irongym27',
    instagram: 'https://www.instagram.com/iron.gym.atd',
    hazaraVerified: 'https://hazara.pk/listing/iron-gym/',
  },
  weeklyHours: [
    { day: 'Saturday', hours: '09:00 AM – 11:00 PM', open: true },
    { day: 'Sunday', hours: '09:00 AM – 11:00 PM', open: true },
    { day: 'Monday', hours: '09:00 AM – 11:00 PM', open: true },
    { day: 'Tuesday', hours: '09:00 AM – 11:00 PM', open: true },
    { day: 'Wednesday', hours: '09:00 AM – 11:00 PM', open: true },
    { day: 'Thursday', hours: '09:00 AM – 11:00 PM', open: true },
    { day: 'Friday', hours: 'Closed (Day Off)', open: false },
  ],
  includedBenefits: [
    {
      title: 'Floor Coaching at Zero Extra Charge',
      detail: 'Workout routines and exercise form corrections included directly inside your monthly fee.',
    },
    {
      title: 'Custom Diet & Progress Guidance',
      detail: 'Practical muscle-building and fat-loss diet guidance from Coach Jahangir Bhai with no hidden trainer fees.',
    },
    {
      title: 'Separate Men’s & Ladies’ Timings',
      detail: 'Dedicated afternoon slots for female members alongside open morning and evening men’s hours.',
    },
    {
      title: 'Clean Air, Lighting & Changing Room',
      detail: 'Proper ventilation with zero odor, dedicated changing room, sound system, and studio floor lighting.',
    },
  ],
  gallery: [
    {
      id: 'gallery-slat-wall',
      title: 'Signature Timber-Slat Wall & Roman Chair Zone',
      caption:
        'Charcoal backdrop with warm gold Iron Gym lettering, wooden slat paneling, and burgundy-padded core stations.',
      imageUrl: '/src/assets/images/irongym/iron_floor_1.jpg',
      imagePosition: 'object-[6%_center]',
    },
    {
      id: 'gallery-preacher',
      title: 'Preacher Curl Bench & Mirrored Floor',
      caption:
        'Heavy-duty preacher station with EZ-curl plates, warm LED floor skirting, and full-wall mirrors overlooking Abbottabad.',
      imageUrl: '/src/assets/images/irongym/iron_floor_2.jpg',
    },
    {
      id: 'gallery-cables',
      title: 'Precor Cable Crossover & Pulling Station',
      caption:
        'Commercial dual-stack cable crossover, pull-up bars, and high-visibility crimson and gold floor accents.',
      imageUrl: '/src/assets/images/irongym/iron_logo_banner.jpg',
    },
    {
      id: 'gallery-ropes',
      title: 'Braided Rope & Cable Attachment Rack',
      caption:
        'Heavy-duty leather-gripped triceps ropes and precision pin-loaded cable towers for upper-body hypertrophy.',
      imageUrl: '/src/assets/images/irongym/iron_floor_3.jpg',
    },
    {
      id: 'gallery-mural',
      title: 'Fitness, Diet & Power Typography Wall',
      caption:
        'Sunlit training corridor featuring Iron Gym’s crimson and black fitness, nutrition, and bodybuilding wall mural.',
      imageUrl: '/src/assets/images/irongym/iron_floor_4.jpg',
    },
    {
      id: 'gallery-grip',
      title: 'Tri-Grip Plates & Wrist Conditioning Gear',
      caption:
        'Dedicated Iron Fist tri-grip plates and forearm roller accessories for grip endurance and isolation work.',
      imageUrl: '/src/assets/images/irongym/iron_floor_5.jpg',
    },
  ] satisfies IronGymGalleryItem[],
};

export const IRON_GYM_ZONES: IronGymZone[] = [
  {
    id: 'strength-benches',
    title: 'Free Weights & Bicep Preacher Floor',
    category: 'Strength & Iron',
    level: 'Beginner to Lifter',
    equipmentFocus: 'Preacher Curl, EZ Bars, Free Weights',
    coachingNote: 'Form coaching included free',
    summary:
      'Anchored by heavy burgundy-upholstered benches, angled EZ-curl bars, and full-wall mirrors so you can lock in clean hypertrophy technique.',
    imageUrl: '/src/assets/images/irongym/iron_floor_2.jpg',
  },
  {
    id: 'precor-cable-rig',
    title: 'Precor Cable Crossover & Back Rig',
    category: 'Strength & Iron',
    level: 'All Levels',
    equipmentFocus: 'Precor Cable Stack, Pull-Up Bars',
    coachingNote: 'Smooth pulley maintenance',
    summary:
      'Dual-stack Precor cable tower equipped for chest flyes, lat pulldowns, face pulls, and multi-grip chin-ups under bright mirror lighting.',
    imageUrl: '/src/assets/images/irongym/iron_logo_banner.jpg',
  },
  {
    id: 'tricep-grip-station',
    title: 'Cable Attachments, Forearm & Grip Work',
    category: 'Strength & Iron',
    level: 'Intermediate & Strength',
    equipmentFocus: 'Braided Ropes, Tri-Grip Plates, Bars',
    coachingNote: 'Targeted arm & grip routines',
    summary:
      'Leather-gripped tricep pushdown ropes, V-bars, and Iron Fist 2.5 kg tri-grip plate rollers tailored for forearm density and arm strength.',
    imageUrl: '/src/assets/images/irongym/iron_floor_3.jpg',
  },
  {
    id: 'cardio-conditioning',
    title: 'Treadmill & Indoor Cycling Zone',
    category: 'Cardio & Conditioning',
    level: 'All Fitness Levels',
    equipmentFocus: 'Treadmill, Upright Cycling Machine',
    coachingNote: 'Heart-rate & fat-loss guidance',
    summary:
      'Well-maintained motorized treadmills and upright cycling stations supporting daily fat loss, stamina conditioning, and warm-ups.',
    imageUrl: '/src/assets/images/irongym/iron_floor_4.jpg',
  },
  {
    id: 'coaching-diet-plans',
    title: 'Free Coaching & Diet Plans (Jahangir Bhai)',
    category: 'Coaching & Plans',
    level: 'Men & Women Beginners',
    equipmentFocus: 'Custom Split + Nutrition Guidance',
    coachingNote: 'Zero extra fee on monthly plans',
      summary:
        'Train with Coach Jahangir Bhai for daily workout programming, machine orientation, and practical home-cooked meal plans at no extra fee.',
      imageUrl: '/src/assets/images/irongym/iron_floor_1.jpg',
      imagePosition: 'object-[6%_center]',
    },
  {
    id: 'changing-ventilation',
    title: 'Ventilated Floor, Lighting & Changing Room',
    category: 'Amenities',
    level: 'Daily Member Comfort',
    equipmentFocus: 'Fresh Airflow, Sound System, Changing Area',
    coachingNote: 'Verified spotless & odor-free',
    summary:
      'Clean changing room, proper cross-ventilation with zero gym odor, crisp lighting for physique check-ins, and high-energy floor sound.',
    imageUrl: '/src/assets/images/irongym/iron_floor_5.jpg',
  },
];

export const IRON_GYM_INITIAL_REVIEWS: IronGymReview[] = [
  {
    id: 'rev-sardar-sharafat',
    authorName: 'Sardar Sharafat Ali',
    memberSince: 'Member since 2019',
    rating: 5,
    title: 'Clean ventilation, affordable fee, and zero extra trainer charges',
    comment:
      'I have been training here since 2019 and it has been a great fitness place with proper trainers, neat and clean floor, proper ventilation with no smell, and affordable monthly plans without any extra charges. Great lighting for a photo session as well.',
    source: 'Hazara.pk Verified',
    createdAt: '2025-02-11T04:42:00.000Z',
  },
  {
    id: 'rev-hamza',
    authorName: 'Hamza',
    rating: 5,
    title: 'Free training programs, diet plans, and clean environment',
    comment:
      'Great place to visit. Proper ventilation, proper training methods, diet plans—and all of this is included in your monthly fee with no extra charges. No smell, clean environment, and nice lighting.',
    source: 'Hazara.pk Verified',
    createdAt: '2025-02-10T16:46:00.000Z',
  },
  {
    id: 'rev-qasim',
    authorName: 'Qasim',
    rating: 5,
    title: 'Every machine runs smoothly and the owner is very welcoming',
    comment:
      'It was an awesome experience being a member of Iron Gym. Very good gym, every machine runs smoothly, the floor stays neat and clean, the owner is supportive, and all equipment is well maintained.',
    source: 'Hazara.pk Verified',
    createdAt: '2025-03-23T23:28:00.000Z',
  },
  {
    id: 'rev-bilal-abbasi',
    authorName: 'Mohammad Bilal Abbasi',
    rating: 5,
    title: 'Strong coaching support from Jahangir Bhai',
    comment:
      'Iron Gym is a very good gym for overall fitness in Abbottabad. Jahangir Bhai is a dedicated and knowledgeable trainer who stays active on the floor.',
    source: 'Hazara.pk Verified',
    createdAt: '2025-03-23T23:28:00.000Z',
  },
  {
    id: 'rev-abdullah-abid',
    authorName: 'Abdullah Abid',
    memberSince: '1+ year member',
    rating: 5,
    title: 'Cozy, disciplined atmosphere for all ages',
    comment:
      'I have been working out at Iron Gym for nearly a year, and my progress has been remarkable due to the guidance. The atmosphere is welcoming for all ages—beyond physical growth, you build real discipline.',
    source: 'Hazara.pk Verified',
    createdAt: '2025-02-10T23:00:00.000Z',
  },
  {
    id: 'rev-haseeb-javed',
    authorName: 'Haseeb Javed',
    memberSince: 'Jadoon Colony resident',
    rating: 5,
    title: 'Convenient Murree Road access and separate ladies timings',
    comment:
      'The gym offers separate timings for men and women, which is very convenient in Jadoon Colony. Well-equipped with weight machines plus a treadmill and cycling machine.',
    source: 'Hazara.pk Verified',
    createdAt: '2025-02-11T03:23:00.000Z',
  },
  {
    id: 'rev-ubaid-rashid',
    authorName: 'Ubaid Ullah Rashid',
    rating: 5,
    title: 'Friendly coach and motivating training floor',
    comment:
      'Iron Gym is a great place for physical fitness. Jahangir Bhai is a very friendly and helpful trainer for both beginners and regular lifters.',
    source: 'Hazara.pk Verified',
    createdAt: '2025-03-23T23:25:00.000Z',
  },
  {
    id: 'rev-ali',
    authorName: 'Ali',
    rating: 5,
    title: 'Proper changing room, sound system, and diet guidance',
    comment:
      'Great place for physical fitness. Proper ventilation, training methods, diet plans, proper changing room, and free floor coaching with a clean environment and energetic sound system.',
    source: 'Hazara.pk Verified',
    createdAt: '2025-02-11T04:11:00.000Z',
  },
];

export const IRON_GYM_FAQS: IronGymFaqItem[] = [
  {
    id: 'faq-personal-training',
    category: 'Coaching',
    question: 'Do you offer personal training?',
    answer:
      'Yes. Head Coach Jahangir Bhai (Coach Jahangir) stays active on the training floor to guide beginners and experienced lifters with daily workout splits, exercise form corrections, and practical diet plans—included free inside your regular monthly membership with no extra trainer fees.',
  },
  {
    id: 'faq-peak-hours',
    category: 'Timings',
    question: 'What are the peak hours?',
    answer:
      'Iron Gym is open Saturday through Thursday from 09:00 AM to 11:00 PM (closed Friday). The after-work and evening men’s batch (04:30 PM – 11:00 PM) is our busiest window, while morning sessions (09:00 AM – 11:30 AM) offer a quieter floor. Dedicated ladies-only timings run in the afternoon.',
  },
  {
    id: 'faq-trial-pass',
    category: 'Trial Visit',
    question: 'Is there a trial pass available?',
    answer:
      'Yes. Use the Free Visit form above to reserve a complimentary floor trial pass (IRON-XXXX) for any Saturday through Thursday shift. Walk into our Jadoon Colony floor with your code for an equipment tour and goal assessment with zero upfront charge.',
  },
  {
    id: 'faq-ladies-timings',
    category: 'Batches',
    question: 'Are there separate timings for ladies?',
    answer:
      'Yes. Iron Gym provides dedicated daytime/afternoon hours exclusively for women alongside separate morning and evening batches for men. Call or message 0310-9809394 before your first visit to confirm the exact afternoon ladies’ slot.',
  },
  {
    id: 'faq-membership-included',
    category: 'Membership',
    question: 'What is included in the monthly membership?',
    answer:
      'Your monthly fee covers full access to our Precor dual-stack cable crossover, preacher curl and free-weight benches, treadmills and upright cycling cardio machines, clean changing room, ventilated odor-free floor, and free coaching and diet guidance. Contact 0310-9809394 for current monthly package rates.',
  },
  {
    id: 'faq-location',
    category: 'Location',
    question: 'Where is Iron Gym located in Abbottabad?',
    answer:
      'We are located on Murree Road in Jadoon Colony, Abbottabad, KPK, directly opposite MNAK Restaurant / Hotel and Orush CNG Station (GPS: 34.1573038, 73.2408844).',
  },
];

