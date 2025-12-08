import Hero from './(sections)/Hero';
import Skills from './(sections)/Skills';
import Experience from './(sections)/Experience';
import ProjectsPreview from './(sections)/ProjectsPreview';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Skills />
      <Experience />
      <ProjectsPreview />
    </div>
  );
}
