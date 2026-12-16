// Every internal URL is built here, so links stay consistent when routes change.

export const routes = {
  home: "/",
  services: "/services/",
  howWeWork: "/how-we-work/",
  about: "/about/",
  contact: "/contact/",
  privacy: "/privacy/",
} as const;

export const serviceHref = (slug: string) => `/services/${slug}/`;

/** Opens the contact form with a topic already chosen. */
export const enquireHref = (topic: string) => `/contact/?topic=${topic}`;
