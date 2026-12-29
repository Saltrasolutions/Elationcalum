/** Everything Calum may want to change later lives in src/content. */
export const site = {
  brand: "ELATIONCAL",
  name: "Calum McNeill",
  descriptor: "CALUM McNEILL | PERSONAL TRAINING",
  phoneDisplay: "07833 993923",
  phoneHref: "tel:+447833993923",
  email: "cmcoaching25@gmail.com",
  whatsappNumber: "447833993923",
  gym: "Elation Fitness Training",
  address: ["419 Balmore Road", "Parkhouse Business Park", "Glasgow", "G22 6NU"],
  /** Set to Calum's username, without the @, to switch on every Instagram link. */
  instagram: "elationcal" as string | null,
  /** Set to true when the site launches, so search engines may list it. */
  searchable: false,
};

export const whatsappMessage =
  "Hi Calum, I’m interested in finding out more about your coaching and booking a free consultation.";

export const whatsapp = (message: string = whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

const place = encodeURIComponent(`${site.gym}, ${site.address.join(", ")}`);
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${place}`;
export const mapEmbed = `https://www.google.com/maps?q=${place}&z=14&output=embed`;

export const instagramUrl = site.instagram ? `https://www.instagram.com/${site.instagram}/` : null;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About me" },
  { href: "/coaching", label: "Coaching" },
  { href: "/prices", label: "Prices" },
  { href: "/contact", label: "Contact" },
];
