export interface WeddingEvent {
  id: string;
  title: string;
  titleOdia?: string;
  subtitle: string;
  date: string; // ISO datetime
  dateLabel: string;
  time: string;
  venueName: string;
  address: string;
  mapsUrl: string;
  description: string;
  image: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export const wedding = {
  bride: {
    name: 'Ananya',
    fullName: 'Ananya Mohapatra',
    parents: 'Mr. Subhash Chandra Mohapatra & Mrs. Sujata Mohapatra',
    grandparents: 'Late Sri Bira Kishore Mohapatra & Smt. Kamala Mohapatra',
  },
  groom: {
    name: 'Arjun',
    fullName: 'Arjun Ranjan Patra',
    parents: 'Mr. Ranjan Kumar Patra & Mrs. Lata Patra',
    grandparents: 'Late Sri Gopal Patra & Smt. Bina Patra',
  },
  hashtag: '#AnanyaWedsArjun',

  // The single authoritative wedding date used by the countdown.
  weddingDateISO: '2026-12-12T19:30:00+05:30',
  muhurat: 'Shubh Muhurat: 7:30 PM, 12th December 2026',
  muhuratOdia: 'ଶୁଭ ମୁହୂର୍ତ୍ତ: ଏଣୁ ୭:୩୦, ଡିସେମ୍ବର ୧୨, ୨୦୨୬',

  invitationMessage:
    'With the divine blessings of Lord Jagannath and the blessings of our elders, we cordially invite you and your family to grace the auspicious wedding ceremony of our beloved children.',
  invitationMessageOdia:
    'ଭଗବାନ ଜଗନ୍ନାଥଙ୍କ ଦିବ୍ୟ ଆଶୀର୍ବାଦ ଓ ଆମ ପୂର୍ବପୁରୁଷଙ୍କ ଆଶୀର୍ବାଦ ସହ ଆମେ ଆପଣଙ୍କୁ ଓ ଆପଣଙ୍କ ପରିବାରଙ୍କୁ ଆମ ପିଲାମାନଙ୍କ ଶୁଭ ବିବାହ ଉତ୍ସବରେ ସାଦର ଆମନ୍ତ୍ରଣ ଜଣାଉଛେ।',

  mainVenue: {
    name: 'Bhubaneswar Convention Centre',
    address: 'Janla Road, Bhubaneswar, Odisha 751056',
    mapsUrl: 'https://maps.google.com/?q=Bhubaneswar+Convention+Centre',
    dateLabel: '12th December 2026',
    timeLabel: '7:30 PM onwards',
  },

  events: [
    {
      id: 'nirbandha',
      title: 'Nirbandha',
      titleOdia: 'ନିର୍ବନ୍ଧ',
      subtitle: 'The Engagement',
      date: '2026-12-10T17:00:00+05:30',
      dateLabel: '10th December 2026',
      time: '5:00 PM',
      venueName: 'Mohapatra Residence',
      address: 'Sahi Street, Old Town, Bhubaneswar',
      mapsUrl: 'https://maps.google.com/?q=Old+Town+Bhubaneswar',
      description:
        'The promise is made. Elders from both families bless the couple as rings are exchanged amid rituals and joy.',
      image:
        'https://images.pexels.com/photos/8887264/pexels-photo-8887264.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    },
    {
      id: 'mangana',
      title: 'Mangana',
      titleOdia: 'ମାଙ୍ଗନ',
      subtitle: 'The Haldi Ceremony',
      date: '2026-12-11T09:30:00+05:30',
      dateLabel: '11th December 2026',
      time: '9:30 AM',
      venueName: 'Mohapatra Residence',
      address: 'Sahi Street, Old Town, Bhubaneswar',
      mapsUrl: 'https://maps.google.com/?q=Old+Town+Bhubaneswar',
      description:
        'Turmeric, marigolds and laughter. A sunlit morning ritual to bless the bride with a radiant glow.',
      image:
        'https://images.pexels.com/photos/17262049/pexels-photo-17262049.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    },
    {
      id: 'barajatri',
      title: 'Barajatri',
      titleOdia: 'ବରଯାତ୍ରୀ',
      subtitle: "The Groom's Procession",
      date: '2026-12-12T18:00:00+05:30',
      dateLabel: '12th December 2026',
      time: '6:00 PM',
      venueName: 'Bhubaneswar Convention Centre',
      address: 'Janla Road, Bhubaneswar, Odisha',
      mapsUrl: 'https://maps.google.com/?q=Bhubaneswar+Convention+Centre',
      description:
        'The groom arrives in a joyful procession, welcomed at the gate by the bride’s family with aarti and flowers.',
      image:
        'https://images.pexels.com/photos/39137514/pexels-photo-39137514.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    },
    {
      id: 'bahaghara',
      title: 'Bahaghara',
      titleOdia: 'ବାହାଘର',
      subtitle: 'The Wedding Ceremony',
      date: '2026-12-12T19:30:00+05:30',
      dateLabel: '12th December 2026',
      time: '7:30 PM',
      venueName: 'Bhubaneswar Convention Centre',
      address: 'Janla Road, Bhubaneswar, Odisha',
      mapsUrl: 'https://maps.google.com/?q=Bhubaneswar+Convention+Centre',
      description:
        'By the holy fire, amid Vedic chants, two souls unite — the most sacred moment of the celebration.',
      image:
        'https://images.pexels.com/photos/37951746/pexels-photo-37951746.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    },
    {
      id: 'reception',
      title: 'Chaturthi & Reception',
      titleOdia: 'ଚତୁର୍ଥୀ ଓ ରିସେପ୍ସନ',
      subtitle: 'The Grand Celebration',
      date: '2026-12-15T19:00:00+05:30',
      dateLabel: '15th December 2026',
      time: '7:00 PM',
      venueName: 'Mayfair Lagoon Lawns',
      address: 'Jayadev Vihar, Bhubaneswar, Odisha',
      mapsUrl: 'https://maps.google.com/?q=Mayfair+Lagoon+Bhubaneswar',
      description:
        'An evening of feasting, music and blessings as the newly-weds are welcomed by everyone.',
      image:
        'https://images.pexels.com/photos/35508972/pexels-photo-35508972.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    },
  ] as WeddingEvent[],

  gallery: [
    {
      src: 'https://images.pexels.com/photos/35069916/pexels-photo-35069916.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'The couple embracing during their ceremony',
    },
    {
      src: 'https://images.pexels.com/photos/38982424/pexels-photo-38982424.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Evening celebration in vibrant attire',
    },
    {
      src: 'https://images.pexels.com/photos/17000484/pexels-photo-17000484.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'The couple at the outdoor ceremony',
    },
    {
      src: 'https://images.pexels.com/photos/39137514/pexels-photo-39137514.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Shower of petals over the couple',
    },
    {
      src: 'https://images.pexels.com/photos/11749509/pexels-photo-11749509.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Portrait of the bride and groom',
    },
    {
      src: 'https://images.pexels.com/photos/33088099/pexels-photo-33088099.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'A quiet moment on the wedding day',
    },
    {
      src: 'https://images.pexels.com/photos/28210870/pexels-photo-28210870.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Traditional wedding portrait',
    },
    {
      src: 'https://images.pexels.com/photos/17000467/pexels-photo-17000467.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      alt: 'Celebrating love in nature',
    },
  ] as GalleryImage[],

  heroImage:
    'https://images.pexels.com/photos/28210870/pexels-photo-28210870.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  venueImage:
    'https://images.pexels.com/photos/8887264/pexels-photo-8887264.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',

  // Shared link used by WhatsApp / copy-link sharing.
  shareUrl: typeof window !== 'undefined' ? window.location.href : '',
  shareMessage:
    'You are warmly invited to the wedding of Ananya & Arjun — 12th December 2026, Bhubaneswar. Open your invitation:',

  whatsappContacts: [
    { label: 'Bride’s Family', name: 'Mr. Subhash Mohapatra', phone: '919000000001' },
    { label: 'Groom’s Family', name: 'Mr. Ranjan Patra', phone: '919000000002' },
  ],
};

export type WeddingData = typeof wedding;
