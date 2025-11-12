export type Project = {
  title: string;
  desc: string;
  href?: string;
  tags?: string[];
};

export const projects: Project[] = [
  {
    title: "Portfolio Website",
    desc: "Personal portfolio built with React + TypeScript.",
    href: "https://github.com/abhishek/portfolio",
    tags: ["React", "TypeScript", "CSS"],
  },
  {
    title: "Weather App",
    desc: "Weather forecast dashboard using OpenWeather API.",
    href: "https://github.com/abhishek/weather-app",
    tags: ["API", "Hooks", "UI"],
  },
];
