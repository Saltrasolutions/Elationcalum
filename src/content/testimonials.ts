/** `lead` is shown large, `quote` below it. Both are the client's own words. */
export type Testimonial = { lead: string; quote: string };

/**
 * Genuine client feedback, supplied by Calum. Clients asked not to be named, so never add names here.
 * Shortened in places (marked with …), with only capitals and spelling tidied.
 */
export const testimonials: Testimonial[] = [
  {
    lead: "The progress I’ve noticed has been night and day.",
    quote: "The exercises I was doing before have improved massively, and even the smallest adjustments to my technique and movement have made a noticeable difference.",
  },
  {
    lead: "I lost over 2 stone in weight and became really interested in strength training.",
    quote: "I was nervous because I hadn’t exercised for a long time but Calum made the exercises accessible for all. … His methods made it feel like it was possible to progress.",
  },
  {
    lead: "I feel like I have gotten stronger and faster on the pitch.",
    quote: "I have improved in the gym lifting heavier and feel more explosive. … Calum has helped me a lot throughout the past year making me a better player on the pitch physically and he is just a great guy.",
  },
  {
    lead: "I’d definitely recommend him to anyone looking for a personal trainer.",
    quote: "Cal has been great from the start, very helpful, supportive and knowledgeable. He makes me feel comfortable in the gym, explains things clearly and keeps me motivated to push myself and work towards my goals.",
  },
  {
    lead: "You have his full attention when he is delivering a PT session.",
    quote: "Calum is a nice guy, great communicator and listens to what is important to you the client. … He is also very motivated and gets great satisfaction from client progress.",
  },
];
