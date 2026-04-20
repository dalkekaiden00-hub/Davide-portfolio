import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Contact from "@/components/sections/Contact";
import ScrollProgress from "@/components/ui/ScrollProgress";
import NeuralBackground from "@/components/ui/NeuralBackground";
import MouseSpotlight from "@/components/ui/MouseSpotlight";
import ThemeToggle from "@/components/ui/ThemeToggle";

import profileData from "../../data/profile.json";
import skillsData from "../../data/skills.json";
import experienceData from "../../data/experience.json";
import projectsData from "../../data/projects.json";
import contactData from "../../data/contact.json";

import type {
  Profile,
  Skill,
  Experience as ExperienceType,
  Project,
  Contact as ContactType,
} from "@/types";

const profile = profileData as Profile;
const skills = skillsData as Skill[];
const experience = experienceData as ExperienceType[];
const projects = projectsData as Project[];
const contact = contactData as ContactType;

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <NeuralBackground />
      <MouseSpotlight />
      <ThemeToggle />
      <main className="relative z-10">
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Experience experience={experience} />
        <Projects projects={projects} />
        <Contact contact={contact} />
      </main>
    </>
  );
}
