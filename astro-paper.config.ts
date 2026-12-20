import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://luca-demma.github.io/",
    title: "LD’s Brain Dump",
    description: "An unhealthy need to understand how things work",
    author: "Luca Demma",
    profile: "https://github.com/luca-demma",
    ogImage: "og.png",
    lang: "en",
    timezone: "Europe/Madrid",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: false,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [
    {
      name: "github",
      url: "https://github.com/luca-demma",
      linkTitle: "Luca Demma on GitHub",
    },
    {
      name: "linkedin",
      url: "https://www.linkedin.com/in/luca-demma/",
      linkTitle: "Luca Demma on LinkedIn",
    },
    {
      name: "mail",
      url: "mailto:demma.luca@gmail.com",
      linkTitle: "Email Luca Demma",
    },
  ],
  shareLinks: [],
});
