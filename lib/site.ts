// Single source of truth for all shop details.
// Add the WhatsApp group / Facebook / Google review links here when ready —
// the matching cards switch from "Coming soon" to live automatically.

export const site = {
  name: "La Mer",
  fullName: "La Mer — Women's Villa",
  legalName: "La Mer Women's Villa",
  tagline: "Everything she needs, all in one graceful place.",
  description:
    "La Mer — Women's Villa is a ladies' boutique on Mamburam Road, Kavungal Para (VK Padi, Malappuram, Kerala). Three-piece sets, tops, pants, party wear, western wear and newborn essentials. Open every day, 9 AM – 10 PM.",
  url: "https://lamervilla.in",
  locale: "en_IN",

  phones: [
    { display: "+91 95627 03606", tel: "+919562703606", whatsapp: false },
    { display: "+91 85940 03606", tel: "+918594003606", whatsapp: false },
    { display: "+91 95624 26347", tel: "+919562426347", whatsapp: true },
  ],
  whatsappNumber: "919562426347",
  whatsappMessage: "Hi, I'd like to know about your new collection",

  address: {
    street: "Mamburam Road, Kavungal Para",
    locality: "VK Padi",
    region: "Kerala",
    district: "Malappuram",
    postalCode: "676306",
    country: "IN",
    plusCode: "3W6C+WJM",
  },
  geo: { lat: 11.0623249, lng: 75.9215523 },
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=11.0623249,75.9215523",

  hours: { open: "09:00", close: "22:00", label: "9 AM – 10 PM", days: "Open every day" },

  social: {
    instagram: "https://www.instagram.com/la.mer.villa/",
    instagramHandle: "@la.mer.villa",
    facebook: "", // add later
    whatsappGroup: "", // add later
    googleReviews: "", // add once Google Business Profile is verified
  },

  categories: [
    { name: "Three-piece sets", note: "Everyday & festive" },
    { name: "Tops", note: "Casual to dressy" },
    { name: "Pants", note: "Comfort, every fit" },
    { name: "Party wear", note: "For the big evenings" },
    { name: "Western wear", note: "Modern & easy" },
    { name: "Newborn", note: "Soft little essentials" },
  ],

  keywords: [
    "La Mer",
    "La Mer Women's Villa",
    "ladies boutique Mamburam",
    "women's boutique VK Padi",
    "ladies shop Kavungal Para",
    "boutique near Tirurangadi",
    "ladies wear Malappuram",
    "three piece sets Malappuram",
    "party wear for women Kerala",
    "women's clothing store Malappuram",
  ],
} as const;

export const whatsappLink = (msg: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(msg)}`;

export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.district}, ${site.address.region} ${site.address.postalCode}`;
