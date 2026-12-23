import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { submitToGoogleSheet } from '../googleSheets';
import './Rsvp.css';
import { useLanguage } from '../language';

type Choice = 'accept' | 'decline';

const seals: { value: Choice; word: string; line: string; si: [string, string] }[] = [
  { value: 'accept', word: 'Joyfully', line: 'accepts', si: ['සතුටින්', 'සහභාගි වෙමි'] },
  { value: 'decline', word: 'Regretfully', line: 'declines', si: ['කනගාටුයි', 'සහභාගි විය නොහැක'] },
];

export const Rsvp: React.FC = () => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [status, setStatus] = useState<Choice | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError(t('Please write your name on the card.', 'කරුණාකර ඔබේ නම ලියන්න.'));
    if (!status) return setError(t('Please press a seal to give your answer.', 'කරුණාකර ඔබේ පිළිතුර තෝරන්න.'));
    setIsSubmitting(true);
    setError(null);
    try {
      await submitToGoogleSheet('rsvp', { name, status });
      setIsSubmitted(true);
    } catch (err) {
      console.error(err);
      setError(t('The card could not be sent. Please try again.', 'පිළිතුර යැවීමට නොහැකි විය. කරුණාකර නැවත උත්සාහ කරන්න.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rsvp-post" id="rsvp" aria-labelledby="rsvp-title">
      <small>{t('Kindly reply', 'කරුණාකර පිළිතුරු දෙන්න')}</small>
      <h2 id="rsvp-title">{t("Répondez s'il vous plaît", 'ඔබේ පැමිණීම දන්වන්න')}</h2>

      <div className="rsvp-stage">
        <AnimatePresence mode="wait" initial={false}>
          {!isSubmitted ? (
            <motion.form
              key="card"
              className="rsvp-card"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 30, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1.2 }}
              viewport={{ once: true }}
              exit={{ y: 120, scale: 0.55, opacity: 0, rotate: 0, transition: { duration: 0.7, ease: [0.6, 0, 0.4, 1] } }}
              transition={{ duration: 0.9 }}
            >
              <svg className="rsvp-stamp" viewBox="0 0 160 200" aria-hidden="true">
                <rect width="160" height="200" fill="#fffaf0" />
                <rect x="14" y="14" width="132" height="172" fill="#1f3a1d" />
                <image href="/couple/stamp.webp" x="19" y="19" width="122" height="124" preserveAspectRatio="xMidYMid slice" />
                <rect x="19" y="19" width="122" height="162" fill="none" stroke="#d9b362" strokeWidth="1.5" />
                <path d="M19 143H141" stroke="#d9b362" strokeWidth="1.5" />
                <text x="80" y="162" textAnchor="middle" fontFamily="Great Vibes, cursive" fontSize="19" fill="#f6dfa6">Dilini &amp; Sachin</text>
                <text x="80" y="176" textAnchor="middle" fontFamily="Marcellus SC, serif" fontSize="9" letterSpacing="1.5" fill="#f6dfa6">4 March 2027</text>
              </svg>
              <svg className="rsvp-postmark" viewBox="0 0 170 90" aria-hidden="true">
                <defs><path id="rs-ring" d="M45 45m-31 0a31 31 0 1 1 62 0a31 31 0 1 1-62 0" /></defs>
                <g fill="none" stroke="currentColor">
                  <circle cx="45" cy="45" r="40" strokeWidth="1.6" />
                  <circle cx="45" cy="45" r="24" strokeWidth=".8" />
                  <path d="M88 28q10-6 20 0t20 0t20 0t20 0M88 40q10-6 20 0t20 0t20 0t20 0M88 52q10-6 20 0t20 0t20 0t20 0M88 64q10-6 20 0t20 0t20 0t20 0" strokeWidth="1.5" />
                </g>
                <text fontFamily="Marcellus SC, serif" fontSize="8" letterSpacing="1.5" fill="currentColor">
                  <textPath href="#rs-ring">AMBALANGODA · RIVER’S EDGE ·</textPath>
                </text>
                <text x="45" y="43" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontWeight="600" fontSize="12" fill="currentColor">4 MAR</text>
                <text x="45" y="55" textAnchor="middle" fontFamily="Marcellus SC, serif" fontSize="8" fill="currentColor">2027</text>
              </svg>

              <p className="rsvp-salute">{t('Dear Dilini & Sachin,', 'ආදරණීය දිලිනි සහ සචින්,')}</p>

              <label className="rsvp-line">
                <span className="sr-only">{t('Your name', 'ඔබේ නම')}</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('your name', 'ඔබේ නම')}
                  autoComplete="name"
                  disabled={isSubmitting}
                />
              </label>

              <fieldset className="rsvp-seals" disabled={isSubmitting}>
                <legend>{t('…would like you to know they', 'ඔබේ විවාහ මංගල්‍යයට මම…')}</legend>
                {seals.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    className={`rsvp-seal ${s.value}`}
                    aria-pressed={status === s.value}
                    onClick={() => { setStatus(s.value); setError(null); }}
                  >
                    <i aria-hidden="true">{s.value === 'accept' ? '♥' : '✿'}</i>
                    <b>{t(s.word, s.si[0])}</b> {t(s.line, s.si[1])}
                  </button>
                ))}
              </fieldset>

              <p className="rsvp-sign">{t('…your kind invitation.', 'ආරාධනයට ස්තූතියි.')}</p>

              {error && <p className="rsvp-error" role="alert">{error}</p>}

              <button type="submit" className="rsvp-send" disabled={isSubmitting}>
                {isSubmitting ? t('Sealing your card…', 'යවමින් පවතී…') : t('Seal & send', 'පිළිතුර යවන්න')}
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="sent"
              className="rsvp-sent"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              role="status"
            >
              <div className="rsvp-envelope" aria-hidden="true">
                <span className="flap" />
                <motion.span
                  className="wax"
                  initial={{ scale: 2.4, opacity: 0, rotate: -40 }}
                  animate={{ scale: 1, opacity: 1, rotate: -8 }}
                  transition={{ delay: 0.55, type: 'spring', stiffness: 260, damping: 14 }}
                >
                  D&amp;S
                </motion.span>
              </div>
              <h3>{status === 'accept' ? t('See you at the Poruwa!', 'පෝරුව අසලදී හමුවෙමු!') : t('You will be missed', 'ඔබේ අඩුව අපට දැනේවි')}</h3>
              <p>
                {status === 'accept'
                  ? t(`Thank you, ${name.trim()}. Your card is on its way to us. We can't wait to celebrate with you.`, `ස්තූතියි, ${name.trim()}. ඔබ සමඟ මේ සතුට බෙදාගැනීමට අපි නොඉවසිල්ලෙන් බලා සිටිමු.`)
                  : t(`Thank you, ${name.trim()}. We'll keep you close in our hearts on our special day.`, `ස්තූතියි, ${name.trim()}. අපගේ සුවිශේෂී දිනයේදී ඔබ අපගේ හදවත් තුළ සිටීවි.`)}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

