import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import './LoveStory.css';

const photo = (suffix = '') => `/pre/WhatsApp Image 2026-12-14 at 14.39.19${suffix}.jpeg`;

const chapters = [
  {
    title: 'One More Minute',
    words: 'We would say goodbye, then find one more thing to talk about. Somewhere in those extra minutes, we began to fall in love.',
    image: photo(' (2)'),
  },
  {
    title: 'The Little Things',
    words: 'A familiar laugh. A quiet moment side by side. The little things became our favourite part of being together.',
    image: photo(' (1)'),
  },
  {
    title: 'Hand in Hand',
    words: 'With the Doha skyline across the water and your hand in mine, even a simple walk felt like a date.',
    image: photo(' (3)'),
  },
  {
    title: 'A Lifetime of Us',
    words: 'On 4 March 2027, we chose a lifetime of those ordinary days. And with everyone we love beside us, we made that promise out loud.',
    image: photo(),
  },
];

const numbers = ['One', 'Two', 'Three', 'Four'];

export function LoveStory() {
  const [chapter, setChapter] = useState(0);
  const letter = useRef<HTMLDialogElement>(null);
  const current = chapters[chapter];
  const turn = (step: number) => setChapter(i => (i + step + chapters.length) % chapters.length);

  return (
    <section className="love-story" aria-labelledby="love-title">
      <h2 id="love-title">Our Love Story</h2>
      <p>Tap a photo to read each chapter</p>
      <div className="garden-path">
        <img src="/couple/temple-doha.webp" loading="lazy"
          alt="A winding floral ribbon between a Sri Lankan temple and the Doha waterfront." />
        {chapters.map(({title, image}, i) => (
          <button key={title} className="garden-chapter" aria-haspopup="dialog"
            onClick={() => { setChapter(i); letter.current?.showModal(); }}>
            <img src={image} alt="" loading="lazy" />
            <span>Chapter {numbers[i]}</span>
            {title}
          </button>
        ))}

      </div>
      <dialog className="story-letter" ref={letter} aria-labelledby="story-heading"
        onClick={event => { if (event.target === event.currentTarget) letter.current?.close(); }}>
        <div>
          <button className="story-close"
            aria-label="Close story" onClick={() => letter.current?.close()}><X size={20} /></button>
          <article key={chapter} aria-live="polite">
            <img src={current.image} alt="Dilini and Sachin" />
            <small>Chapter {chapter + 1} of {chapters.length}</small>
            <h3 id="story-heading">{current.title}</h3>
            <p>{current.words}</p>
          </article>
          <nav aria-label="Story chapters">
            <button aria-label="Previous chapter" onClick={() => turn(-1)}><ArrowLeft size={20}/></button>
            <span>Dilini &amp; Sachin</span>
            <button aria-label="Next chapter" onClick={() => turn(1)}><ArrowRight size={20}/></button>
          </nav>
        </div>
      </dialog>
    </section>
  );
}

