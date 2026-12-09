import {
  AboutCard,
  AvCard,
  ContactCard,
  EnglishCard,
  NowCard,
  QuoteCard,
  StackCard,
  WorkCard,
  YearsCard,
} from "./cards";

const cards = [AboutCard, NowCard, YearsCard, EnglishCard, WorkCard, AvCard, QuoteCard, StackCard, ContactCard];

export default function Bento() {
  return (
    <section className="bento">
      {cards.map((Card, index) => (
        <div key={index} className="bento-cell" style={{ "--i": index }}>
          <Card />
        </div>
      ))}
    </section>
  );
}
