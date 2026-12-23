import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './IntroDoor.css';
import { LanguageSwitch, useLanguage } from '../language';
import { Butterflies } from './Butterflies';

const CLIP_SECONDS = 7.1;   // start the closing light here; the 8s clip finishes underneath it
const PLAYBACK_RATE = 1;

interface IntroVideoProps {
  onComplete: () => void;
  onReveal?: () => void;
  onStart: () => void;
}

export const IntroVideo: React.FC<IntroVideoProps> = ({ onComplete, onStart, onReveal }) => {
  const { t } = useLanguage();
  const [showVideo, setShowVideo] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const endedRef = useRef(false);

  const [flash, setFlash] = useState(false);

  const playbackTimeout = useRef<number | undefined>(undefined);

  React.useEffect(() => () => window.clearTimeout(playbackTimeout.current), []);

  const handleEnter = () => {
    onStart();
    // Keep the invitation accessible if playback stalls or never starts.
    playbackTimeout.current = window.setTimeout(handleVideoEnd, 12000);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.playbackRate = PLAYBACK_RATE;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => handleVideoEnd());
      }
    }
    setShowVideo(true);

  };

  const handleVideoEnd = () => {
    if (endedRef.current) return;
    endedRef.current = true;
    window.clearTimeout(playbackTimeout.current);
    // 1) video drifts forward into a warm ivory light
    setFlash(true);
    // 2) hero mounts underneath, then the light dissolves away to reveal it
    setTimeout(() => {
      videoRef.current?.pause();
      onReveal?.();
      setIsExiting(true);
    }, 900);
    setTimeout(onComplete, 900 + 1400);
  };

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Video Layer (Always rendered for iOS compatibility) */}
          <motion.div 
            className="absolute inset-0 w-full h-full bg-black z-0"
            initial={{ opacity: 0 }}
            animate={flash ? { opacity: 1, scale: 1.08, filter: 'brightness(1.35) blur(2px)' } : { opacity: showVideo ? 1 : 0 }}
            transition={{ duration: flash ? 1.1 : 0.15, ease: 'easeIn' }}
          >
            {/* On wide screens the portrait clip is shown whole, over a soft blur of itself */}
            <img src="/intro-couple-poster.webp" alt="" aria-hidden="true"
              className="hidden landscape:block absolute inset-0 w-full h-full object-cover scale-110 blur-2xl brightness-75" />
            <video
              ref={videoRef}
              src="/intro-couple.mp4"
              poster="/intro-couple-poster.webp"
              muted={true}
              playsInline
              preload="auto"
              onLoadedMetadata={e => { e.currentTarget.defaultPlaybackRate = PLAYBACK_RATE; e.currentTarget.playbackRate = PLAYBACK_RATE; }}
              onTimeUpdate={e => { if (e.currentTarget.currentTime >= CLIP_SECONDS) handleVideoEnd(); }}
              onEnded={handleVideoEnd}
              className="relative w-full h-full object-cover landscape:object-contain"
            />
          </motion.div>

          {/* ivory light bloom that bridges the video into the hero */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 z-[5] pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 50% 50%, #fffdf6 0%, #fbf1de 45%, #f3e3c8 100%)' }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={flash ? { opacity: 1, scale: 1.4 } : { opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          />

          <AnimatePresence>
            {!showVideo && (
              <motion.div className="invite-cover" exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}>
                <div className="invite-paper">
                  <LanguageSwitch />
                  <h1>{t('Dilini', 'දිලිනි')} <em>&amp;</em> {t('Sachin', 'සචින්')}</h1>
                  <button type="button" onClick={handleEnter}>{t('View Invitation', 'ආරාධනය බලන්න')}</button>
                  <Butterflies />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

