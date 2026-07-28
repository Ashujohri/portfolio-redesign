import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Experience from "@/components/Experience";
import Exploring from "@/components/Exploring";
import Projects from "@/components/Projects";
import Credentials from "@/components/Credentials";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Chatbot from "@/components/Chatbot";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Reveal>
        <About />
      </Reveal>
      <Reveal>
        <Stack />
      </Reveal>
      <Reveal>
        <Experience />
      </Reveal>
      <Reveal>
        <Exploring />
      </Reveal>
      <Reveal>
        <Projects />
      </Reveal>
      <Reveal>
        <Credentials />
      </Reveal>
      <Reveal>
        <Testimonials />
      </Reveal>
      <Reveal>
        <Contact />
      </Reveal>
      <Chatbot />
    </main>
  );
}
