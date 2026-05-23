export const SALON = {
  name: "Lasea",
  tagline: "Luxury Beauty. Timeless Confidence.",
  city: "Mumbai",
  address: "Altamount Road, South Mumbai, Maharashtra 400026",
  phone: "+91 22 4000 1999",
  email: "concierge@lasea.in",
  established: 1999,
  hours: "Tue–Sun · 10:00 – 20:00",
  instagram: "https://instagram.com",
};

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  image: string;
};

export const SERVICES: ServiceItem[] = [
  {
    id: "hair-styling",
    title: "Hair Styling",
    description: "Editorial cuts, blowouts, and polished finishes tailored to your silhouette.",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "hair-spa",
    title: "Hair Spa",
    description: "Deep restoration rituals for weightless shine and scalp serenity.",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "makeup",
    title: "Makeup",
    description: "Soft-glow complexion artistry for boardrooms, evenings, and camera-ready moments.",
    image:
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "skin-care",
    title: "Skin Care",
    description: "Clinical-meets-luxury protocols for luminous, resilient skin.",
    image:
      "https://images.unsplash.com/photo-1570172619647-d9fef959a88f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "bridal",
    title: "Bridal Services",
    description: "Curated trials, couture styling, and calm orchestration for your day.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "nails",
    title: "Nail Services",
    description: "Architectural shapes, nourishing care, and whisper-quiet luxury.",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "facial",
    title: "Facial Treatments",
    description: "Bespoke facials with premium actives and sculpting massage.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "grooming",
    title: "Premium Grooming",
    description: "Refined detailing for the modern professional—discreet and immaculate.",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0e3e4?auto=format&fit=crop&w=900&q=80",
  },
];

export type Stylist = {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
};

export const STYLISTS: Stylist[] = [
  {
    id: "amara",
    name: "Amara V.",
    role: "Creative Director · Hair",
    bio: "Editorial-trained; known for precision cuts and quiet glamour.",
    image:
      "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "elena",
    name: "Elena R.",
    role: "Lead Skin Specialist",
    bio: "Skin-first philosophy with a gentle, results-led touch.",
    image:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "mira",
    name: "Mira K.",
    role: "Bridal & Makeup Artist",
    bio: "Soft-focus elegance for corporate leaders and celebration nights.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "noor",
    name: "Noor S.",
    role: "Colour Architect",
    bio: "Dimensional colour that moves beautifully under Mumbai light.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Lasea is my pre-board-meeting ritual. Impeccable service, serene space, and results that feel expensive in the best way.",
    name: "Priya M.",
    role: "Finance Director",
  },
  {
    quote:
      "Finally a salon that respects time and taste. The team listens—my colour has never looked this natural.",
    name: "Ananya K.",
    role: "Product Lead",
  },
  {
    quote:
      "Bridal trials were calm, curated, and cinematic. I felt entirely held.",
    name: "Rhea S.",
    role: "Architect",
  },
];

export const FAQS = [
  {
    q: "How do I book an appointment?",
    a: "Use the online booking panel to choose your service, stylist, date, and time. You will receive an on-screen confirmation once your slot is secured.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Please cancel or reschedule at least 12 hours in advance so we can offer your time to another guest. Late cancellations may incur a fee for reserved bridal blocks.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept UPI, major cards, and select corporate invoicing for members. A deposit may apply for bridal bookings.",
  },
  {
    q: "What are your salon timings?",
    a: "Tuesday through Sunday, 10:00 to 20:00. Mondays are reserved for deep sanitisation and team training.",
  },
  {
    q: "Do you offer bridal services?",
    a: "Yes—trials, day-of styling, and bespoke packages. Our bridal concierge will align timelines with your planner.",
  },
];

export const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1522338140262-f46f5913618a?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
];
