import { Navbar } from '../components/Navbar';
import { Projects } from '../components/Projects';
import { Footer } from '../components/Footer';

export function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#050508]">
      <Navbar />
      <div className="pt-20">
        <Projects />
      </div>
      <Footer />
    </div>
  );
}
