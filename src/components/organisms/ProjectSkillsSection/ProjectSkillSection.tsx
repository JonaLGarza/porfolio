import { SkillPill } from "../../atoms/SkillPill/SkillPill";
import { ProjectCard } from "../../molecules/ProjectCard/ProjectCard";
import { useTranslation } from "react-i18next";

interface Project {
  title: string;
  description: string;
  badges: string[];
}

interface SkillGroup {
  name: string;
  items: string[];
}

export default function ProjectsSkillsSection() {
  const { t } = useTranslation();

  const groups = t("skills.groups", { returnObjects: true }) as SkillGroup[];
  const projects = t("projects_section.items", { returnObjects: true }) as Project[];

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto space-y-16">
      <div>
        <h2 className="text-2xl font-bold mb-6">{t("skills.heading")}</h2>
        <dl className="space-y-4">
          {Array.isArray(groups) &&
            groups.map((group) => (
              <div key={group.name} className="sm:grid sm:grid-cols-[180px_1fr] sm:gap-4">
                <dt className="text-sm font-semibold mb-2 sm:mb-0 sm:pt-1">{group.name}</dt>
                <dd className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <SkillPill key={skill} label={skill} />
                  ))}
                </dd>
              </div>
            ))}
        </dl>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-6">{t("projects_section.heading")}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.isArray(projects) &&
            projects.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                badges={project.badges}
                description={project.description}
              />
            ))}
        </div>
      </div>
    </section>
  );
}
