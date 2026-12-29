export type Testimonial = { quote: string; name: string; detail?: string };

/**
 * Genuine client testimonials only, used with permission.
 * The home page section appears as soon as there is at least one entry:
 *   { quote: "Their exact words", name: "First name", detail: "1-to-1 coaching" }
 */
export const testimonials: Testimonial[] = [];
