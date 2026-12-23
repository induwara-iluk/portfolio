import { getContent } from "@/lib/content/get";
import Nav from "@/components/Nav";
import {
  AwardsSection,
  ContactSection,
  EducationSection,
  ExperienceSection,
  Footer,
  Hero,
  ProjectsSection,
  SkillsSection,
  VolunteeringSection,
} from "@/components/Sections";

// Rebuilt at most once a minute; saving in /admin refreshes it immediately.
export const revalidate = 60;

export default async function Home() {
  const c = await getContent();
  return (
    <>
      <Nav name={c.profile.name} cvUrl={c.profile.cvUrl} />
      <main>
        <Hero p={c.profile} />
        <ExperienceSection items={c.experience} />
        <ProjectsSection items={c.projects} />
        <SkillsSection groups={c.skills} title={c.profile.skillsTitle} />
        <EducationSection items={c.education} coursework={c.profile.coursework} />
        <AwardsSection items={c.awards} />
        <VolunteeringSection items={c.volunteering} />
        <ContactSection p={c.profile} />
      </main>
      <Footer name={c.profile.name} />
    </>
  );
}
