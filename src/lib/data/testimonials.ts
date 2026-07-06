export interface Testimonial {
  id: string;
  author: string;
  role: string;
  body: string;
  rating: number;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  { id: "tst-001", author: "Elena Marchetti", role: "Skincare Enthusiast & Blogger", body: "Aura has completely transformed my approach to skincare. The ingredients are transparent, the formulations are thoughtful, and my skin has never looked better. I've replaced my entire 10-step routine with their curated essentials.", rating: 5, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" },
  { id: "tst-002", author: "Dr. Sarah Chen", role: "Board-Certified Dermatologist", body: "As a dermatologist, I'm cautious about what I recommend. Aura's formulations use clinically-proven concentrations of active ingredients without unnecessary irritants. The barrier repair cream is one of the best ceramide products I've seen.", rating: 5, avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80" },
  { id: "tst-003", author: "Marcus Rivera", role: "Men's Grooming Editor", body: "Finally, a skincare brand that doesn't feel gendered or overly complicated. Clean, effective, and the packaging looks elegant on my shelf. The Purifying Gel Wash is my daily go-to.", rating: 5, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" },
  { id: "tst-004", author: "Yuki Tanaka", role: "Clean Beauty Advocate", body: "I've been searching for truly clean skincare that doesn't compromise on efficacy. Aura proves you can have both — rigorous science and clean ingredients.", rating: 5, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80" },
  { id: "tst-005", author: "Olivia Brooks", role: "Long-Time Customer", body: "Six months in and I can honestly say my skin is healthier than it's been in years. The Vitamin C serum faded my dark spots, and Cloud Cream is the only moisturizer that doesn't break me out.", rating: 5, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80" },
];
