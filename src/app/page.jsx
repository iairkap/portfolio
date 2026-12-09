import Bento from "./components/home/Bento";
import Experience from "./components/home/Experience";
import Hero from "./components/home/Hero";

export default function Home() {
  return (
    <main className="page home">
      <Hero />
      <Bento />
      <Experience />
    </main>
  );
}
