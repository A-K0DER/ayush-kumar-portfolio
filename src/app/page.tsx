import Nav from "@/components/Nav";
import HeroTerminal from "@/components/HeroTerminal";
import Stats from "@/components/Stats";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-16">
        <HeroTerminal />
        <div className="mt-8 sm:mt-10">
          <Stats />
        </div>
        <div className="mt-16 sm:mt-24">
          <Experience />
        </div>
        <div className="mt-16 sm:mt-24">
          <Skills />
        </div>
        <div className="mt-16 sm:mt-24">
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}
