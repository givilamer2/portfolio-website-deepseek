import { About } from "./components/About";
import { Awards } from "./components/Awards";
import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { Nav } from "./components/Nav";
import { Ticker } from "./components/Ticker";
import { Work } from "./components/Work";
import { useReveal } from "./hooks";

export default function App() {
  useReveal();

  return (
    <div className="site">
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Work />
        <Journey />
        <Awards />
        <About />
        <Contact />
      </main>
    </div>
  );
}
