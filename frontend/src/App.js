import { Toaster } from "sonner";
import { Dock, Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { About } from "@/components/landing/About";
import { Services } from "@/components/landing/Services";
import { Projects } from "@/components/landing/Projects";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { WindowProvider } from "@/components/landing/TerminalWindow";

function App() {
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
      <Toaster theme="dark" position="top-right" offset={64} />
    </WindowProvider>
  );
}

export default App;
