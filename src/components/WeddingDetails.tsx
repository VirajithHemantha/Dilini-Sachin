import { useEffect, useRef, useState } from 'react';
import { CalendarPlus, MapPin, ArrowUp, ArrowLeft, ArrowRight, Heart, Plus } from 'lucide-react';
import { events } from './Timeline';
import { Rsvp } from './Rsvp';
import './WeddingDetails.css';
import { LoveStory } from './LoveStory';
import { inView, MotionConfig } from 'motion/react';
import './WeddingMotion.css';
import { useLanguage } from '../language';

const start = Date.parse('2027-03-04T09:00:00+05:30');
const calendar = [
  'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Invitemint//Wedding//EN',
  'BEGIN:VEVENT', 'UID:dilini-sachin-20270304@invitemint',
  'DTSTAMP:20261216T000000Z', 'DTSTART:20270304T033000Z', 'DTEND:20270304T100000Z',
  'SUMMARY:Dilini & Sachin’s Wedding', 'LOCATION:River’s Edge Hotel\\, Madampe\\, Ambalangoda 80300\\, Sri Lanka',
  'DESCRIPTION:Poruwa ceremony at 9:32 AM\\, registration at 10:38 AM (Sri Lanka time).',
  'END:VEVENT', 'END:VCALENDAR', ''
].join('\r\n');

function WeddingClock() {
  const { t } = useLanguage();
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const seconds = Math.floor(Math.abs(start - now) / 1000);
  const units = [
    Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60
  ];
  return (
    <section className="dial-section">
      <div className="clock-sky" aria-hidden="true">
        {Array.from({length: 40}, (_, i) => (
          <i key={i} style={{
            left: ((i * 37) % 47 + (i % 2 ? 53 : 0)) + '%',
            top: (5 + (i * 53) % 90) + '%',
            animationDelay: -(i % 9) * .6 + 's'
          }} />
        ))}
      </div>
      <h2>{now < start ? t('Wedding Countdown', 'විවාහ දිනයට තව') : t('Since Our Wedding', 'අපගේ විවාහයෙන් පසු')}</h2>
      <div className="orrery">
        <svg viewBox="-160 -160 320 320" fill="none" stroke="currentColor" aria-hidden="true">
          <defs>
            <linearGradient id="clockGold" x2="1" y2="1">
              <stop stopColor="#885416" />
              <stop offset=".5" stopColor="#dba34c" />
              <stop offset="1" stopColor="#90581d" />
            </linearGradient>
            <path id="compassStar" d="M0 -13 Q1 -1 8 0 Q1 1 0 13 Q-1 1 -8 0 Q-1 -1 0 -13Z" fill="currentColor" stroke="none" />
          </defs>
          <circle r="143" strokeOpacity=".45" />
          <circle r="133" pathLength="120" strokeDasharray=".12 .88" strokeWidth="5" />
          <circle r="122" stroke="url(#clockGold)" strokeWidth="1.5" />
          <circle r="116" strokeOpacity=".4" />
          {Array.from({length:12}, (_, i) => (
            <g key={i} transform={'rotate(' + i*30 + ') translate(0 -143)'}>
              {i%3 === 0 ? <use href="#compassStar" /> : <path d="M0 -5 L3 0 0 5 -3 0Z" fill="currentColor" />}
            </g>
          ))}
          <g transform={'rotate(' + units[3]*6 + ')'}>
            <circle cy="-122" r="10" fill="#c0852e" opacity=".18" stroke="none" />
            <circle cy="-122" r="4" fill="#4f7f55" />
          </g>
          <g transform="translate(0 -77)" stroke="url(#clockGold)" strokeWidth="2">
            <circle cx="-9" r="14" /><circle cx="9" r="14" />
            <path d="M-15 -14 L-9 -21 -3 -14 -9 -9Z" fill="#ffffff" />
          </g>
          <use href="#compassStar" transform="translate(0 86) scale(.65)" />
          <path d="M-55 86h40m30 0h40" strokeWidth=".7" />
        </svg>
        <div className="day-count">
          <span className={units[0] > 999 ? 'long-count' : ''}>{units[0]}</span>
          <span>{t(units[0] === 1 ? 'Day' : 'Days', 'දින')}</span>
        </div>
      </div>
      <div className="dials">
        {t(['Hours', 'Minutes', 'Seconds'], ['පැය', 'මිනිත්තු', 'තත්පර']).map((label, i) => (
          <div key={label} className="dial">
            <span><b key={units[i+1]} className="clock-number">{String(units[i+1]).padStart(2, '0')}</b></span>
            <span className="dial-label">{label}</span>
          </div>
        ))}
      </div>
      <time dateTime="2027-03-04">{t('4 March 2027', '2027 මාර්තු 4')}</time>
    </section>
  );
}


function Album() {
  const { t } = useLanguage();
  const [page, setPage] = useState(0);
  const portraits = [
    { src: '/couple/moment-1.webp', alt: 'standing together among the city towers at dusk' },
    { src: '/couple/moment-2.webp', alt: 'laughing together against a colourful wall' },
    { src: '/couple/moment-3.webp', alt: 'smiling together in a selfie' },
    { src: '/couple/moment-4.webp', alt: 'holding hands on a waterfront walk' },
  ];
  const turn = (step: number) => setPage(p => (p + step + portraits.length) % portraits.length);
  return (
    <section className="album">
      <div>
        <small>{t('Dilini & Sachin', 'දිලිනි සහ සචින්')}</small>
        <h2>{t('Our Moments', 'අපේ සොඳුරු මතක')}</h2>
        <div className="album-controls">
          <button aria-label="Previous portrait" onClick={() => turn(-1)}><ArrowLeft /></button>
          <span aria-live="polite">{String(page + 1).padStart(2, '0')} / {String(portraits.length).padStart(2, '0')}</span>
          <button aria-label="Next portrait" onClick={() => turn(1)}><ArrowRight /></button>
        </div>
      </div>
      <button className="prints" aria-label="Turn to next portrait" onClick={() => turn(1)}>
        {portraits.map(({src, alt}, i) => (
          <span key={src} aria-hidden={i !== page}>
            <img loading="lazy" src={src} alt={'Dilini and Sachin ' + alt} />
          </span>
        ))}
      </button>
    </section>
  );
}

export function WeddingDetails() {
  const { t } = useLanguage();
  const [showMap, setShowMap] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const pieces = root.current!.querySelectorAll<HTMLElement>(
      ':scope > section, .programme li, .reply, footer'
    );
    return inView(pieces, element => {
      element.classList.add('arrived');
    }, { margin: '0px 0px -8% 0px' });
  }, []);
  return (
    <div className="wedding-details" ref={root}>
      <WeddingClock />
      <section className="venue">
        <div className="arch-map">
          {showMap ? (
            <iframe title="River’s Edge Hotel, Ambalangoda"
              src="https://maps.google.com/maps?q=River's%20Edge%20madampe%20Ambalangoda%2C%20madampe%2C%20Ambalangoda%2080300%2C%20Sri%20Lanka&z=15&output=embed" />
          ) : (
            <button className="map-cover" onClick={() => setShowMap(true)}>
              <img src="/unnamed.webp" alt="River’s Edge Hotel, its garden courtyard and lily pond at dusk" loading="lazy" width="1360" height="907" />
              <span><MapPin size={16} /> {t('Explore the map', 'සිතියම බලන්න')}</span>
            </button>
          )}
        </div>
        <div>
          <small>{t('Where we gather', 'අප හමුවන තැන')}</small>
          <h2>{t('Location', 'ස්ථානය')}</h2>
          <p className="text-3xl font-semibold">{t('River’s Edge Hotel', 'රිවර්ස් එජ් හෝටලය')}</p>
          <p>{t('Madampe', 'මාදම්පේ')}<br />{t('Ambalangoda 80300, Sri Lanka', 'අම්බලන්ගොඩ 80300, ශ්‍රී ලංකාව')}</p>
          {showMap && <button className="block mx-auto mt-3 underline text-base" onClick={() => setShowMap(false)}>{t('Close map', 'සිතියම වසන්න')}</button>}
          <a className="wedding-link" href="https://maps.app.goo.gl/m68nJ7DXwJn6xLgq8" target="_blank" rel="noreferrer">
            <MapPin size={17} /> {t('View in Google Maps', 'Google Maps හි බලන්න')}
          </a>
        </div>
      </section>
      <section className="date-sheet">
        <div>
          <h2>{t('Save the Date', 'දිනය මතක තබාගන්න')}</h2>
          <time className="block text-2xl font-semibold" dateTime="2027-03-04">{t('Thursday, 4 March 2027', '2027 මාර්තු 4 බ්‍රහස්පතින්දා')}</time>
          <p>{t('9:00 AM – 3:30 PM · Sri Lanka time', 'පෙ.ව. 9.00 – ප.ව. 3.30')}</p>
          <a className="wedding-link" download="Dilini-Sachin.ics" href={'data:text/calendar;charset=utf-8,' + encodeURIComponent(calendar)}>
            <CalendarPlus size={17} /> {t('Add to Calendar', 'දින දර්ශනයට එක් කරන්න')}
          </a>
        </div>
        <div className="month" aria-hidden="true">
          <small>{t('March · 2027', '2027 මාර්තු')}</small>
          <div className="grid grid-cols-7">
            {t([...'SMTWTFS'], ['ඉ', 'ස', 'අ', 'බ', 'බ්‍ර', 'සි', 'සෙ']).map((day,i) => <b key={i}>{day}</b>)}
            {Array.from({length:31}, (_,i) => (
              <span key={i} style={i === 0 ? {gridColumnStart: 2} : undefined}>{i === 3 && <Heart strokeWidth={1.3} />}{i+1}</span>
            ))}
          </div>
        </div>
      </section>
      <LoveStory />
      <section className="programme">
        <small>{t('4 March · Ambalangoda', 'මාර්තු 4 · අම්බලන්ගොඩ')}</small>
        <h2>{t('Wedding Timeline', 'උත්සව වැඩසටහන')}</h2>
        <ol>
          {events.map(({icon: Icon, si, ...en}) => ({ Icon, ...t(en, si) })).map(({time, title, Icon, desc}) => (
            <li key={time}>
              <details>
                <summary>
                  <time>{time}</time>
                  <i><Icon size={20} strokeWidth={1.5} /></i>
                  <span>{title} <Plus size={15} /></span>
                </summary>
                <p>{desc}</p>
              </details>
            </li>
          ))}
        </ol>
      </section>
      <Album />
      <MotionConfig reducedMotion="user"><Rsvp /></MotionConfig>
      <footer className="lamp-footer">
        <div className="lamp-stars" aria-hidden="true">
          {Array.from({length: 28}, (_, i) => <i key={i} style={{left: `${(i * 37) % 100}%`, top: `${(i * 53) % 70}%`, animationDelay: `${(i % 7) * .6}s`}} />)}
        </div>
        <p className="lamp-blessing">{t(<>Two hearts, one path,<br />forever begins here</>, <>හදවත් දෙකක්, එකම මාවතක්<br />සදාකාලික බැඳීමක ඇරඹුම</>)}</p>
        <h2>{t('Dilini', 'දිලිනි')} <em>&amp;</em> {t('Sachin', 'සචින්')}</h2>
        <small>04 · 03 · 2027 · {t('River’s Edge Hotel, Ambalangoda', 'රිවර්ස් එජ් හෝටලය, අම්බලන්ගොඩ')}</small>
        <img className="lamp-hotel" src="/unnamed.webp" alt="River’s Edge Hotel at dusk" loading="lazy" width="1360" height="907" />
        <button aria-label="Back to the invitation" onClick={() => window.scrollTo({top:0, behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})}><ArrowUp size={18} /></button>
        <p className="lamp-credit">{t('Want a beautiful wedding website like this? Create yours with', 'මෙවැනි අලංකාර විවාහ වෙබ් අඩවියක් ඔබටත් අවශ්‍යද? අදම අමතන්න')} <a href="https://wa.me/94707819074" target="_blank" rel="noreferrer">invitemint</a></p>
      </footer>
    </div>
  );
}
