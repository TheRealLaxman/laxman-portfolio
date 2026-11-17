import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Skills } from '../components/Skills';
import { Experience } from '../components/Experience';
import { Projects } from '../components/Projects';
import { Contact } from '../components/Contact';
import { Marquee } from '../components/motion/Marquee';
import { techMarquee, mottoMarquee } from '../data/portfolioData';

export function Home({ ready }) {
  return (
    <>
      <Hero ready={ready} />

      <Marquee
        items={techMarquee}
        duration={30}
        accent="#6ea8ff"
        textClassName="font-display text-3xl font-medium uppercase leading-none tracking-[-0.02em] text-white/60 sm:text-5xl"
      />

      <About />
      <Skills />
      <Experience />
      <Projects />

      <Marquee
        items={mottoMarquee}
        duration={36}
        reverse
        accent="#d8ff6e"
        textClassName="font-mono text-xs uppercase tracking-[0.24em] text-white/40 sm:text-sm"
      />

      <Contact />
    </>
  );
}
