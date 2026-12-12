// Site-wide facts and contact details. Only put things here that Nathan has confirmed.

// TODO(content): replace NATHAN_EMAIL_HERE with Nathan's real email address.
// TODO(content): replace NATHAN_LINKEDIN_HERE with Nathan's full LinkedIn profile URL (https://www.linkedin.com/in/...).
// TODO(content): add Nathan's current resume as /public/resume.pdf. The Resume links already point there.

const site = {
  name: "Nathan Albretsen",
  email: "NATHAN_EMAIL_HERE",
  linkedin: "NATHAN_LINKEDIN_HERE",
  resume: "/resume.pdf",
  headline: "I build robots, and the sensors and controls that run them.",
  intro: [
    "I'm a mechanical engineering student at BYU, graduating in May 2027.",
    "My work covers soft robot shape sensing at the BYU RAD Lab, adaptive control for the BYU Mars Rover arm, and a mechatronics robot built from scratch.",
  ],
  seeking: "Looking for robotics roles starting summer 2027.",
  description:
    "I build robots, and the sensors and controls that run them. Nathan Albretsen is a BYU mechanical engineering student graduating May 2027: soft robot shape sensing, Mars Rover arm control and a mechatronics robot built from scratch.",
};

/** Main navigation, shared by the header and footer. */
export const navLinks = [
  { href: "/#work", label: "Work" },
  { href: site.resume, label: "Resume" },
  { href: "/#contact", label: "Contact" },
];

export default site;
