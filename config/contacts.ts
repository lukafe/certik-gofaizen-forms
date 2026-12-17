export type Contact = {
  name: string;
  title: string;
  company: string;
  email: string;
  telegram?: string;
  linkedin?: string;
  /** Photo under /public/photos/ — falls back to the placeholder avatar if missing */
  photo: string;
  fallbackPhoto: string;
  /** Personal booking link (Google Calendar appointment schedule) */
  bookCall: string;
};

export const contacts: Contact[] = [
  {
    name: "Lucas Ceccon",
    title: "Director of New Business",
    company: "CertiK",
    email: "lucas.ceccon@certik.com",
    telegram: "@LucasCecconn",
    linkedin: "https://www.linkedin.com/in/lucas-ceccon-023a3a240/",
    photo: "/photos/lucas.jpg",
    fallbackPhoto: "/photos/lucas.svg",
    bookCall: "https://calendar.app.google/Z2ZzuczftQtT4hsE6",
  },
];
