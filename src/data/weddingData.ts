import { TimelineEvent, VenueDetail, FaqItem } from '../types';

export const WEDDING_DETAILS = {
  couple: {
    groom: "Ian",
    bride: "Joradyl",
    combined: "Ian & Joradyl",
    hashtag: "#IanAndJoradyl2027",
    subtitle: "are getting married",
    topline: "Together with their families"
  },
  date: {
    formatted: "February 6, 2027",
    dayOfWeek: "Saturday",
    time: "1:30 PM",
    arrivalTime: "Please arrive by 1:00 PM",
    fullDateString: "February 6, 2027 • Saturday • 1:30 PM",
    // Wedding target timestamp in GMT+8 (Asia/Manila)
    targetIso: "2027-02-06T13:30:00+08:00"
  },
  attire: {
    title: "Formal / Semi-Formal Attire",
    description: "We kindly request our beloved guests and families to dress in Formal / Semi-Formal attire in solid shades of sage green (no floral prints), and our Godparents (Ninongs & Ninangs) in Formal / Elegant attire.",
    groups: [
      {
        heading: "Godparents",
        sub: "Ninongs & Ninangs",
        style: "Formal / Elegant Attire",
        note: "Classic black suit with white collared shirt & dark tie for Ninongs; formal sage green gown for Ninangs.",
        photos: [
          { src: "/images/attire/ninong.png", alt: "Ninong formal classic black suit attire" },
          { src: "/images/attire/ninang.png", alt: "Ninang formal sage green lace gown attire" }
        ]
      },
      {
        heading: "Guests & Families",
        sub: "Intended for Guests",
        style: "Formal / Semi-Formal Attire",
        note: "Shades of Sage Green • Solid colors only • No floral prints.",
        photos: [
          { src: "/images/attire/guest-lady.png", alt: "Guest ladies sage green cocktail dress attire" },
          { src: "/images/attire/guest-gentleman.png", alt: "Guest gentlemen sage green dress shirt and slacks attire" }
        ]
      }
    ],
    palette: [
      { name: "Sage Green", hex: "#84A98C", bgClass: "bg-[#84A98C]" },
      { name: "Eucalyptus", hex: "#5F856B", bgClass: "bg-[#5F856B]" },
      { name: "Soft Mint", hex: "#C2D8C8", bgClass: "bg-[#C2D8C8]" },
      { name: "Olive Moss", hex: "#4A6B53", bgClass: "bg-[#4A6B53]" }
    ],
    gentlemen: [
      { strong: "Godparents (Ninongs):", text: "Classic black suit with white collared shirt, dark tie, and leather dress shoes." },
      { strong: "Guests:", text: "Long-sleeved button-down dress shirts or collared shirts in shades of sage green with slacks / dress trousers (tailored blazer or suit jacket optional)." },
      { strong: "Footwear:", text: "Leather dress shoes or smart loafers." }
    ],
    ladies: [
      { strong: "Formal gowns, cocktail dresses, or midi dresses", text: "in solid sage green tones (no floral prints)." },
      { strong: "Dressy pantsuits, chic jumpsuits,", text: "or coordinated separates in solid sage green." },
      { strong: "Comfortable block heels, wedges, or dressy flats", text: "suitable for garden grounds." }
    ],
    reminders: [
      { label: "No Barong Tagalog:", text: "Gentlemen are kindly asked to wear a suit, blazer, or long-sleeved dress shirt instead." },
      { label: "No Sneakers / Slippers:", text: "Sneakers, rubber shoes, slippers, flip-flops, or casual slides are strictly not permitted." },
      { label: "No Sleepwear / Loungewear:", text: "Please avoid pajamas, sleepwear, or casual lounge clothes." },
      { label: "No Shorts or T-shirts:", text: "Kindly refrain from wearing casual denim, shorts, or graphic shirts." },
      { label: "No Floral Dresses:", text: "Please strictly avoid wearing floral dresses or floral prints; solid sage green tones are preferred." },
      { label: "Colors Reserved for the Bride:", text: "Please strictly avoid wearing all-white, ivory, or bridal cream dresses." }
    ]
  }
};

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    time: "1:00 PM",
    title: "Guest Arrival",
    description: "Please arrive at the church to find your seats",
    align: "left"
  },
  {
    time: "1:30 PM",
    title: "Ceremony Begins",
    description: "The wedding ceremony will start promptly",
    align: "right"
  },
  {
    time: "5:00 PM",
    title: "Reception Begins",
    description: "Join us at Flor's Garden",
    align: "left"
  },
  {
    time: "7:00 PM",
    title: "Dinner & Celebration",
    description: "Feast, dance, and celebrate with us",
    align: "right"
  }
];

export const FLORS_GARDEN_GALLERY = [
  { src: "/images/flors-entrance.png", alt: "Flor's Garden entrance signage" },
  { src: "/images/flors-5.jpg", alt: "Garden ceremony aisle with white florals" },
  { src: "/images/flors-3.jpg", alt: "Ceremony backdrop with floral arch" },
  { src: "/images/flors-2.jpg", alt: "Infinity pool overlooking the mountains" },
  { src: "/images/flors-4.jpg", alt: "Flor's Garden villa exterior" },
  { src: "/images/flors-6.jpg", alt: "Main house at Flor's Garden" },
  { src: "/images/flors-1.jpg", alt: "Spacious lounge area with high ceilings" }
];

export const VENUES: VenueDetail[] = [
  {
    id: "ceremony",
    type: "Ceremony",
    name: "Transfiguration of Christ Parish Church",
    address: "M.L. Quezon Street Extension, Brgy. San Roque, Antipolo City",
    description: "A beautiful sacred space where we will exchange our vows before God and our loved ones.",
    image: "/images/church.jpg",
    googleMapsUrl: "https://maps.app.goo.gl/ZFjaGYNU8EGMYcfQ6",
    privateVehicle: {
      routes: "Via Ortigas Ave Ext. or Marcos Highway/Sumulong Highway.",
      parking: "The church has ample gated parking within the compound.",
      note: "It is best to arrive 30 minutes before the mass as the gated area can fill up quickly during peak wedding season. A PWD-friendly ramp is available from the parking area to the main entrance."
    },
    commute: {
      dropoff: "Alight at Robinsons Antipolo or Shopwise.",
      lastLeg: "Take a tricycle and tell the driver: \"Transfiguration Church, Mission Hills.\""
    }
  },
  {
    id: "reception",
    type: "Reception",
    name: "Flor's Garden",
    address: "Sitio Tanza 2, Brgy. San Jose, Antipolo City",
    description: "An enchanting garden setting where we'll celebrate our union with family and friends.",
    image: "/images/venue.jpg",
    googleMapsUrl: "https://maps.app.goo.gl/WC53NqumGTBmFxEU7",
    privateVehicle: {
      routes: "Follow Marcos Highway past Boso-Boso Highland Resort. Turn RIGHT at Tayrosa Trading Hardware (Km 35).",
      parking: "There is a dedicated parking area inside the 5-hectare estate for guests.",
      note: "The venue is in a secluded, nature-heavy area. Ensure your vehicle is in good condition for the uphill drive. Pointed heels are not recommended due to the garden terrain."
    },
    commute: {
      dropoff: "Alight at the Prayer Mountain corner (Tayrosa Hardware) along Marcos Highway.",
      lastLeg: "Take a tricycle from the highway corner to Flor's Garden. Note: It is difficult to get a Grab/Jeep from the venue at night; private transport is highly recommended."
    }
  }
];

export const ENTOURAGE_SECTIONS: Record<string, string[]> = {
  "Parents of the Groom": [
    "Mrs. Ivy V. Avena (Proxy for Father)",
    "Ms. Ira G. Valenzuela (Proxy for Mother)"
  ],
  "Parents of the Bride": [
    "Mr. Herbert R. Candia",
    "Mrs. Evangeline L. Candia"
  ],
  "Principal Sponsors": [
    "Ms. Carmen M. Valenzuela",
    "Mr. Roque L. Maravillas & Mrs. Maria Alma A. Maravillas",
    "Mr. Jimbo C. Gervacio",
    "Mr. Rommel L. Cruz & Mrs. Norena P. Cruz",
    "Mrs. Flordeliza M. Misa",
    "Mr. Antonio Y. Reyes",
    "Mrs. Mia Sheilla M. Enriquez",
    "Mrs. Jonna Dean Aliño-Cubelo",
    "Mr. Ramil J. Raqueño",
    "Ms. Alicia B. Salvador",
    "Mr. Arnaldo F. Cavite Jr.",
    "Mr. Michael C. Lopez"
  ],
  "Candle Sponsors": [
    "Mr. Roque L. Maravillas",
    "Mrs. Maria Alma A. Maravillas"
  ],
  "Cord Sponsors": [
    "Mr. Rommel L. Cruz",
    "Mrs. Norena P. Cruz"
  ],
  "Veil Sponsors": [
    "Mr. Antonio Y. Reyes",
    "Ms. Carmen M. Valenzuela"
  ],
  "Groomsmen": [
    "Best Man: Mr. Rajae Dwight M. Del Rosario",
    "Mr. Ernest John G. Ilustre",
    "Mr. Cedrik T. Roque",
    "Mr. Allen G. Santos",
    "Mr. Aries A. Flores",
    "Mr. Erwin F. Cavite"
  ],
  "Bridesmaids": [
    "Maid of Honor: Ms. Francezka Evar A. Maravillas",
    "Ms. Fabrienne L. Candia",
    "Ms. Aren Mae L. Candia",
    "Ms. April B. Doroquez",
    "Ms. Sheena Mae T. Gracilla",
    "Ms. Trisha Ann A. Sacdalan"
  ],
  "Flower Girl": ["Friane Paula C. Mendoza"],
  "Ring Bearer": ["Finch Raven C. Suela"],
  "Aras / Coin Bearer": ["Reign Francia C. Suela & Moth Ezykiel C. Malahay"],
  "Bible Bearer": ["Ivan V. Avena"]
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is the dress code for the wedding?",
    answer: "The dress code for Guests & Families is Formal / Semi-Formal attire in solid shades of sage green (Sage Green, Eucalyptus, Soft Mint, Olive Moss — no floral prints), while Godparents (Ninongs & Ninangs) are invited to wear Formal / Elegant attire (classic black suit with white collared shirt and dark tie for Ninongs; formal sage green gowns for Ninangs). Guest gentlemen may wear long-sleeved dress shirts or collared shirts in sage green with slacks (blazers optional; please note: no Barong Tagalog), and ladies may wear formal gowns, cocktail dresses, midi dresses, dressy pantsuits, or coordinated separates in solid sage green tones. Please strictly avoid wearing floral dresses, sneakers / rubber shoes, slippers / flip-flops, sleepwear / loungewear, shorts, casual denim, or all-white/ivory dresses."
  },
  {
    question: "Is there parking available at the venue?",
    answer: "Yes, ample parking is available near the ceremony area. Our coordinators will guide you to designated parking spaces upon arrival."
  },
  {
    question: "What time should we arrive at the venue?",
    answer: "We recommend arriving at 1:00 PM to give you enough time to find your seat and settle in. The ceremony will start promptly at 1:30 PM, so please don't be late."
  },
  {
    question: "Are kids allowed at the event?",
    answer: "We love your little ones, but due to space limitations, the event is for adults only."
  },
  {
    question: "Can I bring a +1 guest?",
    answer: "We’d love to celebrate with everyone special to us! As we’re keeping our wedding intimate, additional guests are welcome only for those who have been given a +1. If you’re unsure, please feel free to reach out to us before submitting your RSVP."
  },
  {
    question: "Will there be transportation provided?",
    answer: "Transportation between venues is not provided. We recommend arranging your own transportation or coordinating with fellow guests."
  }
];

export const GIFT_GUIDE = {
  mainText: "Your presence at our wedding is the greatest gift of all.",
  subText: "However, if you wish to honor us with a gift, we would be grateful for a monetary contribution to help us build our new life together. Your generosity will go towards our future home and the adventures that await us.",
  quote: "“A loving heart is the truest wisdom, and your presence fills our hearts with immeasurable joy.”",
  closing: "With heartfelt gratitude"
};

export const RSVP_FORM_URL = "https://forms.gle/6Vvj7myD5iPvQAZy5";

export const PRENUP_GALLERY = [
  {
    src: "/images/prenup-forest.jpg",
    alt: "Ian and Joradyl golden hour portrait in deep forest light",
    caption: "Golden Hour Embrace"
  },
  {
    src: "/images/prenup-umbrella-gaze.jpg",
    alt: "Ian and Joradyl gazing together beneath a clear umbrella",
    caption: "Eyes Only For You"
  },
  {
    src: "/images/prenup-tree.jpg",
    alt: "Ian and Joradyl beneath the giant spreading acacia tree",
    caption: "Under the Old Acacia Tree"
  },
  {
    src: "/images/prenup-trail.jpg",
    alt: "Ian and Joradyl standing along a lush sunlit garden trail",
    caption: "In the Quiet Forest"
  },
  {
    src: "/images/prenup-umbrella-smile.jpg",
    alt: "Ian and Joradyl smiling together under a clear umbrella",
    caption: "Together Forever"
  },
  {
    src: "/images/prenup-meadow.jpg",
    alt: "Ian and Joradyl standing along a sunlit meadow path",
    caption: "Counting Down to Forever"
  },
  {
    src: "/images/prenup-piggyback.jpg",
    alt: "Ian giving Joradyl a joyful piggyback ride along the sunny trail",
    caption: "Joyful Trail Moments"
  },
  {
    src: "/images/prenup-walk-bw.jpg",
    alt: "Ian and Joradyl walking arm-in-arm and laughing in classic black and white",
    caption: "Always By Your Side"
  },
  {
    src: "/images/prenup-sparklers.jpg",
    alt: "Ian and Joradyl holding sparklers by the sea at sunset",
    caption: "Sunset Sparklers"
  },
  {
    src: "/images/prenup-cozy.png",
    alt: "Ian and Joradyl sitting together in olive-green sweaters in a cozy room",
    caption: "At Home With You"
  }
];

