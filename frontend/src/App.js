import { Toaster } from "sonner";
import { useTheme } from "next-themes";
import { Dock, Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { About } from "@/components/landing/About";
import { Services } from "@/components/landing/Services";
import { Projects } from "@/components/landing/Projects";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { PromoBanner } from "@/components/landing/PromoBanner";
import { WindowProvider } from "@/components/landing/TerminalWindow";

function App() {
  const { resolvedTheme } = useTheme();
  return (
    <WindowProvider>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
      <Dock />
      <PromoBanner />
      <Toaster theme={resolvedTheme} position="top-right" offset={64} />
    </WindowProvider>
  );
}

export default App;
