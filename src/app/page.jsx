import Bento from "./components/home/Bento";
import Hero from "./components/home/Hero";

export default function Home() {
  return (
    <main className="page home">
      <Hero />
      <Bento />
    </main>
  );
}
