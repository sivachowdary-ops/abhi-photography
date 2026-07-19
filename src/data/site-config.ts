export const siteConfig = {
  name: "Abhi Photography",
  tagline: "Capturing Moments That Last Forever",
  phone: "9441740855",
  email: "abhiproductions49@gmail.com",
  whatsappNumber: "919441740855",
  whatsappDefaultMessage: "Hi! I'd like to enquire about a photoshoot.",
  studioAddress: "Gummaluru, Poduru Mandalam, West Godavari District, Andhra Pradesh",
  studioHours: "Open Daily: 9:00 AM - 8:00 PM",
  aboutText:
    "[PLACEHOLDER: About Abhi Photography — your story, your passion, your journey in photography. This text will be replaced with the real studio story.]",
  social: {
    instagram: {
      url: "https://www.instagram.com/abhi_photography77.co.in",
      handle: "@abhi_photography77.co.in",
    },
    youtube: {
      url: "https://youtube.com/@abhiphotography77.co.in0",
      handle: "@abhiphotography77.co.in0",
    },
    featuredVideoEmbed: "https://www.youtube.com/embed/b618C8LvZi4",
    featuredVideoUrl: "https://youtu.be/b618C8LvZi4",
  },
} as const;

export const whatsappLink = (message?: string) => {
  const msg = encodeURIComponent(message || siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${msg}`;
};
