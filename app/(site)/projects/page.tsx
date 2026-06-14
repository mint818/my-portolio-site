import PageHeader from "@/components/PageHeader";
import Projects from "@/components/Projects";

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="projects"
        subtitle="Research, product work, and data science projects."
      />
      <Projects />
    </>
  );
}
