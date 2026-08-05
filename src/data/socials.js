import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export const CONTACT = {
  name: "Syed Muzaffer Hussain",
  email: "muzaffersyed839@gmail.com",
  phone: "+91 89043 62792",
  phoneHref: "+918904362792",
  whatsapp: "https://wa.me/918904362792",
  location: "Bengaluru, Karnataka, India",
  github: "https://github.com/Muzaffer-Syed",
  linkedin:
    "https://www.linkedin.com/in/muzaffer-hussain-3924a1358?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  resume: "/resume/Syed_Muzaffer_Hussain_Resume.pdf",
};

export const SOCIALS = [
  { label: "GitHub", href: CONTACT.github, Icon: Github },
  { label: "LinkedIn", href: CONTACT.linkedin, Icon: Linkedin },
  { label: "WhatsApp", href: CONTACT.whatsapp, Icon: SiWhatsapp },
  { label: "Email", href: `mailto:${CONTACT.email}`, Icon: Mail },
  { label: "Phone", href: `tel:${CONTACT.phoneHref}`, Icon: Phone },
];

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
