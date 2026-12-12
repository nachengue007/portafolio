import type { TFunction } from "i18next";

import linkedinLogo from "../assets/redes/LinkedIn_logo.png";
import githubLogo from "../assets/redes/github_logo.png";
import gitlabLogo from "../assets/redes/gitlab_logo.png";
import youtubeLogo from "../assets/redes/Youtube_logo.png";
import emailLogo from "../assets/redes/email_logo.png";

export interface Red {
  id: string;
  nombre: string;
  url: string;
  image: string;
}

export const EMAIL = "fonsecaignacio139@gmail.com";

export function getRedes(t: TFunction): Red[] {
  return [
    {
      id: "linkedin",
      nombre: t(`navbar.socials.linkedin`),
      url: "https://www.linkedin.com/in/ignacio-fonseca-7b5a96263/",
      image: linkedinLogo,
    },
    {
      id: "github",
      nombre: t(`navbar.socials.github`),
      url: "https://github.com/nachengue007",
      image: githubLogo,
    },
    {
      id: "gitlab",
      nombre: t(`navbar.socials.gitlab`),
      url: "https://gitlab.com/murdocc9",
      image: gitlabLogo,
    },
    {
      id: "youtube",
      nombre: t(`navbar.socials.youtube`),
      url: "https://www.youtube.com/@ignaciofonseca5830",
      image: youtubeLogo,
    },
    {
      id: "email",
      nombre: t(`navbar.socials.email`),
      url: `mailto:${EMAIL}`,
      image: emailLogo,
    },
  ];
}
