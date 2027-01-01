import type { ImageMetadata } from "astro";

import cuicaScreenshot from "../assets/projects/cuica.png";
import palindromakerScreenshot from "../assets/projects/palindromaker.png";
import tectecScreenshot from "../assets/projects/tectec.png";

// A project needs at least one public link: a deployed site, a GitHub repo, or both.
// When both exist, the card opens the site and shows the GitHub link as a small link.
export type Project = {
  name: string;
  description: string;
  screenshot: ImageMetadata;
} & ({ site: string; github?: string } | { site?: string; github: string });

// Display order: the first entry is shown first.
// Screenshots are the project's own OG image, saved in src/assets/projects/.
export const projects: Project[] = [
  {
    name: "palindromaker",
    description:
      "Palindrome writing text editor built with TypeScript, React and Tiptap.",
    screenshot: palindromakerScreenshot,
    site: "https://palindromaker.acaua.dev",
    github: "https://github.com/acaua/palindromaker",
  },
  {
    name: "cuica",
    description: "All São Paulo shows in one place.",
    screenshot: cuicaScreenshot,
    site: "https://cuica.acaua.dev",
  },
  {
    name: "tectec",
    description: "The sound of writing.",
    screenshot: tectecScreenshot,
    site: "https://tectec.acaua.dev",
  },
];
