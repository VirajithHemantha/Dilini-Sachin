import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import './LoveStory.css';
import { useLanguage } from '../language';

const photo = (suffix = '') => `/pre/WhatsApp Image 2026-12-14 at 14.39.19${suffix}.jpeg`;

const chapters = [
  {
    title: 'One More Minute',
    words: 'We would say goodbye, then find one more thing to talk about. Somewhere in those extra minutes, we began to fall in love.',
    si: { title: 'තව එක මොහොතක්', words: 'සමුගන්න හැදුවත්, කතා කරන්න තව දෙයක් අපට හැමවිටම තිබුණා. ඒ අමතර මිනිත්තු කිහිපය අතරේ අපි ආදරයෙන් බැඳුණා.' },
    image: photo(' (2)'),
  },
  {
    title: 'The Little Things',
    words: 'A familiar laugh. A quiet moment side by side. The little things became our favourite part of being together.',
    si: { title: 'පුංචි පුංචි දේවල්', words: 'හුරුපුරුදු සිනහවක්. එකිනෙකා ළඟින් ගෙවුණු නිහඬ මොහොතක්. ඒ පුංචි දේවල් අපි එකට සිටීමේ සොඳුරුම කොටස වුණා.' },
    image: photo(' (1)'),
  },
  {
    title: 'Hand in Hand',
    words: 'With the Doha skyline across the water and your hand in mine, even a simple walk felt like a date.',
    si: { title: 'අතිනත ගෙන', words: 'දියෙන් එහා දෝහා නගරය දිලිසෙද්දී, ඔබේ අත මගේ අතේ රැඳෙද්දී, සරල ඇවිදීමක් පවා සොඳුරු හමුවක් වුණා.' },
    image: photo(' (3)'),
  },
  {
    title: 'A Lifetime of Us',
    words: 'On 4 March 2027, we chose a lifetime of those ordinary days. And with everyone we love beside us, we made that promise out loud.',
    si: { title: 'සදහටම අපි', words: '2027 මාර්තු 4 වැනිදා, ඒ සරල සොඳුරු දවස් ජීවිත කාලයටම අපි තෝරාගත්තා. අප ආදරය කරන සියලු දෙනා ළඟ සිටියදී, ඒ පොරොන්දුව අපි හඬ නඟා පැවසුවා.' },
    image: photo(),
  },
];

const numbers = ['One', 'Two', 'Three', 'Four'];
const numbersSi = ['පළමු', 'දෙවන', 'තෙවන', 'සිව්වන'];

export function LoveStory() {
  const { t } = useLanguage();
  const [chapter, setChapter] = useState(0);
  const letter = useRef<HTMLDialogElement>(null);
  const { si, image, ...en } = chapters[chapter];
  const current = { image, ...t(en, si) };
  const turn = (step: number) => setChapter(i => (i + step + chapters.length) % chapters.length);

  return (
    <section className="love-story" aria-labelledby="love-title">
      <h2 id="love-title">{t('Our Love Story', 'අපේ ආදර කතාව')}</h2>
      <p>{t('Tap a photo to read each chapter', 'කතාව කියවීමට ඡායාරූපයක් ස්පර්ශ කරන්න')}</p>
      <div className="garden-path">
        <img src="/couple/temple-doha.webp" loading="lazy"
          alt="A winding floral ribbon between a Sri Lankan temple and the Doha waterfront." />
        {chapters.map(({title, image, si}, i) => (
          <button key={title} className="garden-chapter" aria-haspopup="dialog"
            onClick={() => { setChapter(i); letter.current?.showModal(); }}>
            <img src={image} alt="" loading="lazy" />
            <span>{t(`Chapter ${numbers[i]}`, `${numbersSi[i]} පරිච්ඡේදය`)}</span>
            {t(title, si.title)}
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
            <small>{t(`Chapter ${chapter + 1} of ${chapters.length}`, `පරිච්ඡේදය ${chapter + 1} / ${chapters.length}`)}</small>
            <h3 id="story-heading">{current.title}</h3>
            <p>{current.words}</p>
          </article>
          <nav aria-label="Story chapters">
            <button aria-label="Previous chapter" onClick={() => turn(-1)}><ArrowLeft size={20}/></button>
            <span>{t('Dilini & Sachin', 'දිලිනි සහ සචින්')}</span>
            <button aria-label="Next chapter" onClick={() => turn(1)}><ArrowRight size={20}/></button>
          </nav>
        </div>
      </dialog>
    </section>
  );
}

