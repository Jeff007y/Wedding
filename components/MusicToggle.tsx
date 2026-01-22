
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicToggleProps {
  forcePlay?: boolean;
}

const MusicToggle: React.FC<MusicToggleProps> = ({ forcePlay }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    // Current romantic cinematic audio source
    const audio = new Audio('https://res.cloudinary.com/daaaokfw2/video/upload/v1769088472/The_Love_Bug_Has_Bitten_Background_Score_2_iaeh3u.mp3');
    audio.loop = true;
    audio.volume = 0; // Start at 0 for fade-in
    
    const handleLoadedMetadata = () => {
      audio.currentTime = 12;
    };
    
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audioRef.current = audio;

    return () => {
      if (audio) {
        audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
        audio.pause();
      }
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }
      audioRef.current = null;
    };
  }, []);

  const fadeIn = (targetVolume: number = 0.5, duration: number = 3000) => {
    if (!audioRef.current) return;
    
    if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
    
    const step = targetVolume / (duration / 50);
    audioRef.current.volume = 0;
    
    fadeIntervalRef.current = window.setInterval(() => {
      if (audioRef.current) {
        if (audioRef.current.volume < targetVolume) {
          audioRef.current.volume = Math.min(targetVolume, audioRef.current.volume + step);
        } else {
          if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
        }
      }
    }, 50);
  };

  useEffect(() => {
    if (forcePlay && audioRef.current && !isPlaying) {
      if (audioRef.current.currentTime < 12) {
        audioRef.current.currentTime = 12;
      }
      
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        fadeIn(0.5, 4000); // 4 second slow fade-in
      }).catch(e => console.log("Audio play blocked", e));
    }
  }, [forcePlay]);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        if (audioRef.current.currentTime < 12) {
          audioRef.current.currentTime = 12;
        }
        audioRef.current.volume = 0.5; // Instant volume for manual toggles
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleMusic}
      className="fixed bottom-8 right-8 z-50 p-4 bg-white/60 backdrop-blur-xl rounded-full shadow-[0_10px_40px_rgba(61,44,37,0.15)] border border-white/40 text-[#3d2c25]"
    >
      <AnimatePresence mode="wait">
        {isPlaying ? (
          <motion.div
            key="on"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
          >
            <Volume2 size={24} strokeWidth={1.5} />
          </motion.div>
        ) : (
          <motion.div
            key="off"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
          >
            <VolumeX size={24} strokeWidth={1.5} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default MusicToggle;
