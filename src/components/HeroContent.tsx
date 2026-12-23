import React from 'react';
import { motion, MotionConfig } from 'motion/react';
import './HeroContent.css';
import { useLanguage } from '../language';
import { ChevronDown } from 'lucide-react';
import { useParams, useSearchParams } from 'react-router-dom';

const Sparkle: React.FC<{ style: React.CSSProperties; delay: number }> = ({ style, delay }) => (
  <motion.span
    className="absolute block w-1.5 h-1.5 rounded-full bg-[#e8c27a]"
    style={{ boxShadow: '0 0 8px 2px rgba(232,194,122,0.7)', ...style }}
    animate={{ opacity: [0, 1, 0], scale: [0.4, 1.2, 0.4] }}
    transition={{ duration: 3, repeat: Infinity, delay, ease: 'easeInOut' }}
  />
);

export const HeroContent: React.FC = () => {
  const { t } = useLanguage();
  const { guestName } = useParams();
  const [searchParams] = useSearchParams();
  const prefix = searchParams.get('prefix');
  const name = searchParams.get('guest')?.trim();
  const guest = guestName || (name && (prefix === 'Family' ? name + ' and Family' : [prefix, name].filter(Boolean).join(' ')));

  return (
    <MotionConfig reducedMotion="user"><section
      aria-label="Hero — Save the Date"
      className="invitation-hero relative min-h-[100dvh] overflow-hidden"
    >
      {/* Twinkling sparkles */}
      <Sparkle style={{ top: '18%', left: '12%' }} delay={1.5} />
      <Sparkle style={{ top: '30%', right: '14%' }} delay={2.2} />
      <Sparkle style={{ top: '44%', left: '20%' }} delay={3} />
      <Sparkle style={{ top: '12%', right: '28%' }} delay={3.6} />

      <div className="invitation-copy">
        <div className="invitation-heading">
          <svg className="rings" viewBox="0 0 360 84" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M0 60H92Q108 60 118 44M360 60H268Q252 60 242 44" strokeWidth="1.6" />
            <path d="M36 60q12-10 26 0q-14 10-26 0zM324 60q-12-10-26 0q14 10 26 0z" fill="currentColor" stroke="none" />
            <g strokeWidth="4.5"><circle cx="164" cy="50" r="29" /><circle cx="198" cy="50" r="29" /></g>
            <path d="M164 20l-13-12 6-6h14l6 6z M151 8h26M159 8l5 12 5-12" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          {t('Wedding Invitation', 'විවාහ ආරාධනය')}
          <svg className="rule" viewBox="0 0 280 16" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M0 8h124M156 8h124" /><path d="M140 1l7 7-7 7-7-7z" strokeWidth="2" />
            <path d="M118 8l5-2 5 2-5 2zM152 8l5-2 5 2-5 2z" fill="currentColor" />
          </svg>
        </div>
        <p className="invitation-message">
          {guest && <strong>{t('Dear', 'ආදරණීය')} {guest},</strong>}
          {t(<>You are warmly invited to celebrate<br />the wedding of</>, <>අපගේ විවාහ මංගල්‍යයට<br />ඔබට ආදරයෙන් ආරාධනා කරමු</>)}
        </p>
        <h1 className="invitation-names" aria-label={t('Dilini & Sachin', 'දිලිනි සහ සචින්')}>
          {t('Dilini', 'දිලිනි')} <span>&amp;</span> {t('Sachin', 'සචින්')}
        </h1>
        <svg className="flower-rule" viewBox="0 0 400 44" fill="none" stroke="currentColor" aria-hidden="true">
          <path d="M0 22h160M240 22h160" strokeWidth="1.2" />
          <path d="M160 22l6-3 6 3-6 3zM228 22l6-3 6 3-6 3z" fill="currentColor" />
          {[0, 60, 120, 180, 240, 300].map(a => (
            <path key={a} d="M200 19C193 12 194 6 200 1C206 6 207 12 200 19Z" strokeWidth="1.5" transform={`rotate(${a} 200 22)`} />
          ))}
          <circle cx="200" cy="22" r="2.5" fill="currentColor" />
        </svg>
        <div className="invitation-families">
          <p>{t(<><em>Daughter of</em> Chammi Thereska<br />&amp; Telsan Premanath</>, <>චම්මි තෙරේස්කා සහ<br />ටෙල්සන් ප්‍රේමනාත්ගේ<em>ආදරණීය දියණිය</em></>)}</p>
          <p>{t(<><em>Son of</em> Chaminda Sheelajith<br />&amp; Nirosha Deepani</>, <>චමින්ද ශීලජිත් සහ<br />නිරෝෂා දීපානිගේ<em>ආදරණීය පුතණුවන්</em></>)}</p>
        </div>
        <time dateTime="2027-03-04" className="invitation-date">
          <span className="date-side">{t('Thursday', 'බ්‍රහස්පතින්දා')}</span>
          <span className="date-medal">
            <svg viewBox="-190 -120 380 260" fill="none" stroke="currentColor" aria-hidden="true">
              <circle r="95" strokeWidth="5" /><circle r="87" strokeWidth="1.5" />
              <path d="M0-98C-9-106-6-112 0-118C6-112 9-106 0-98ZM-4-100C-14-112-24-108-20-102M4-100C14-112 24-108 20-102" strokeWidth="2" />
              {[1, -1].map(side => (
                <path key={side} transform={`scale(${side} 1)`} strokeWidth="2.2" strokeLinecap="round"
                  d="M12 104C60 104 82 78 104 58C122 42 150 34 184 38C170 38 164 46 156 44M112 54C104 72 122 84 134 74C142 66 134 56 126 62M84 78C82 98 104 104 110 92C114 84 106 78 100 84M12 104C22 122 40 118 38 108C36 102 28 104 30 110" />
              ))}
              <path d="M0 100C-10 112-8 122 0 134C8 122 10 112 0 100Z" strokeWidth="2" />
            </svg>
            <b>4</b><small>2027</small>
          </span>
          <span className="date-side">{t('March', 'මාර්තු')}</span>
        </time>
      </div>
      <button type="button" className="hero-scroll" aria-label="Scroll to wedding details"
        onClick={event => event.currentTarget.closest('section')?.nextElementSibling?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        })}>
        <ChevronDown size={22} />
      </button>
    </section></MotionConfig>
  );
};
