const support = ["Online programming", "Nutritional advice", "Weekly check-ins", "24/7 contact via WhatsApp"];

export const services = [
  {
    id: "1-to-1", name: "1-to-1 Coaching", when: "Just me",
    line: "Personalised coaching. Individual attention. Your goals.",
    price: "£35", unit: "per hour", includes: ["1-to-1 in-person coaching", ...support],
  },
  {
    id: "2-to-1", name: "2-to-1 Coaching", when: "Me and a partner",
    line: "Train together. Stay accountable. Achieve more together.",
    price: "£25", unit: "per hour", includes: ["2-to-1 in-person coaching", ...support],
  },
  {
    id: "small-group", name: "Small Group PT", when: "In a small group",
    line: "Train with others, push each other and enjoy the process.",
    // The unit (per person, per session) has not been confirmed, so none is shown.
    price: "£20", unit: "", includes: ["Small groups of 3–4 people", ...support],
  },
  {
    id: "online", name: "Online Coaching", when: "From anywhere",
    line: "Professional coaching and structured programming wherever you are.",
    price: "£99", unit: "",
    includes: ["Personalised training programmes", "Programming towards specific events and goals", "Weekly check-ins", "24/7 contact via WhatsApp", "Nutritional advice"],
  },
] as const;

export const onlinePrep = "HYROX, marathons, half marathons and other fitness events";

export const extras = [
  { id: "classes", name: "Classes and bootcamps", line: "Prefer the energy of a class? Ask Calum about his classes and bootcamps." },
  { id: "sports", name: "Sports-specific training", line: "Training for a sport? Ask Calum about coaching built around it." },
];

export const coachingOptions = [
  ...services.map(({ id, name }) => ({ id: id as string, name: name as string })),
  ...extras.map(({ id, name }) => ({ id, name })),
  { id: "taster", name: "Free 45-minute taster session" },
  { id: "unsure", name: "Not sure yet" },
];

export const enquire = (id: string) => `/contact?coaching=${id}#enquire`;
export const BOOK = "/contact#enquire";
