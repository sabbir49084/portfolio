import About from "@/components/About";
import Hero from "@/components/Hero";
import Newsletter from "@/components/Newsletter";
import Services from "@/components/Services";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black transition-colors duration-500">
      <Hero />
      <About />
      <Skills />
      <Services />
      <Newsletter />

    </main>
  );
}