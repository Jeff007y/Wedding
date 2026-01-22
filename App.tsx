
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { MapPin, Heart, ChevronDown } from 'lucide-react';
import Particles from './components/Particles';
import MusicToggle from './components/MusicToggle';
import Countdown from './components/Countdown';

const App: React.FC = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [audioStarted, setAudioStarted] = useState(false);
  const { scrollYProgress } = useScroll();
  
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.05]);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    setAudioStarted(true);
  };

  return (
    <div className="relative w-full overflow-hidden bg-[#fdfbf9] text-[#2c1e19]">
      <Particles />
      <MusicToggle forcePlay={audioStarted} />

      <AnimatePresence>
        {!isOpened && (
          <motion.section
            key="spiritual-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(40px)', transition: { duration: 2 } }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1a1412] px-10 text-center"
          >
            <div className="absolute inset-0 overflow-hidden opacity-20">
              <motion.div 
                animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.1, 1] }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute inset-0 bg-[radial-gradient(circle,rgba(181,141,76,0.3)_0%,transparent_75%)]" 
              />
            </div>

            <div className="relative z-10 space-y-10 max-w-lg flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 0.8, scale: 1 }}
                transition={{ duration: 1.5 }}
                className="text-[#b58d4c] text-4xl font-cinzel font-bold"
              >
                ✝
              </motion.div>
              
              <div className="space-y-6">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 2.5, delay: 0.5 }}
                  className="text-2xl md:text-3xl font-playfair italic leading-relaxed text-white/95 font-medium"
                >
                  "Therefore what God has joined together, let no one separate."
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ duration: 1.5, delay: 2 }}
                  className="font-cinzel tracking-[0.5em] text-[#b58d4c] uppercase text-[11px] font-bold"
                >
                  — Matthew 19:6
                </motion.p>
              </div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3, duration: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenInvitation}
                className="mt-12 px-10 py-4 bg-transparent border border-[#b58d4c] text-[#b58d4c] rounded-full font-cinzel tracking-[0.3em] text-[12px] font-bold hover:bg-[#b58d4c] hover:text-[#1a1412] transition-all duration-500 shadow-[0_0_20px_rgba(181,141,76,0.2)]"
              >
                Open Invitation
              </motion.button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <main className={`relative z-20 w-full ${!isOpened ? 'h-screen overflow-hidden' : ''}`}>
        {/* HERO SECTION */}
        <section className="relative h-screen flex flex-col items-center justify-center text-center px-6">
          <motion.div
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#fdfbf9] via-transparent to-[#fdfbf9] z-10" />
            <img 
              src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop" 
              alt="" 
              className="w-full h-full object-cover opacity-[0.07] grayscale"
            />
          </motion.div>
          
          <div className="space-y-12 z-10 relative">
            <motion.div
              initial={{ opacity: 0, letterSpacing: '0.1em' }}
              whileInView={{ opacity: 1, letterSpacing: '0.4em' }}
              transition={{ delay: 0.5, duration: 2 }}
              className="flex items-center justify-center gap-5 mb-4"
            >
              <div className="h-[1px] w-10 bg-[#b58d4c]/30" />
              <p className="font-cinzel text-[#b58d4c] uppercase text-[11px] font-bold tracking-[0.4em]">
                Engagement Invitation
              </p>
              <div className="h-[1px] w-10 bg-[#b58d4c]/30" />
            </motion.div>
            
            <motion.div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-8xl md:text-[10rem] font-great-vibes text-[#2c1e19] leading-tight drop-shadow-sm"
              >
                Anju & Jerin
              </motion.h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.8 }}
              transition={{ delay: 1.5, duration: 2 }}
              className="font-montserrat text-[#2c1e19] max-w-[320px] mx-auto text-sm md:text-lg leading-relaxed tracking-[0.05em] font-medium"
            >
              Together with their families, we invite you to celebrate our engagement
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0], y: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute bottom-16 left-1/2 -translate-x-1/2 text-[#b58d4c]/60"
          >
            <ChevronDown size={32} strokeWidth={1} />
          </motion.div>
        </section>

        {/* BRIDE SECTION */}
        <section className="min-h-screen flex items-center justify-center py-28 px-8 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-40 bg-gradient-to-b from-transparent to-[#b58d4c]/15" />
          
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-120px" }}
            className="glass-card p-12 md:p-16 rounded-[4rem] w-full max-w-md relative group"
          >
            <div className="space-y-12">
              <div className="space-y-3">
                <span className="text-[11px] font-cinzel tracking-[0.3em] uppercase text-[#b58d4c] font-bold block mb-2">The Bride-to-be</span>
                <h2 className="text-6xl font-great-vibes text-[#2c1e19]">Anju</h2>
              </div>
              
              <div className="space-y-10 font-montserrat text-[#2c1e19]">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#b58d4c] font-bold opacity-80">House</p>
                  <p className="text-2xl font-playfair font-semibold tracking-wide">Purayidathil (H)</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#b58d4c] font-bold opacity-80">Place</p>
                  <p className="text-2xl font-playfair font-semibold tracking-wide">Paloorkavu</p>
                </div>
                <div className="pt-10 border-t border-[#b58d4c]/10">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#b58d4c] font-bold mb-3">Blessed by parents</p>
                  <p className="italic text-base leading-relaxed font-medium text-[#5d463c]">Daughter of Mr. Kuriakose PK<br/>& Mrs. Laly Kuriakose</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* GROOM SECTION */}
        <section className="min-h-screen flex items-center justify-center py-28 px-8 relative bg-white/5">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-40 bg-gradient-to-b from-transparent to-[#b58d4c]/15" />
          
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-120px" }}
            className="glass-card p-12 md:p-16 rounded-[4rem] w-full max-w-md text-right relative group"
          >
            <div className="space-y-12">
              <div className="space-y-3">
                <span className="text-[11px] font-cinzel tracking-[0.3em] uppercase text-[#b58d4c] font-bold block mb-2">The Groom-to-be</span>
                <h2 className="text-6xl font-great-vibes text-[#2c1e19]">Jerin</h2>
              </div>
              
              <div className="space-y-10 font-montserrat text-[#2c1e19]">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#b58d4c] font-bold opacity-80">House</p>
                  <p className="text-2xl font-playfair font-semibold tracking-wide">Mekkaracheril (H)</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#b58d4c] font-bold opacity-80">Place</p>
                  <p className="text-2xl font-playfair font-semibold tracking-wide">Pampavalley</p>
                </div>
                <div className="pt-10 border-t border-[#b58d4c]/10">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#b58d4c] font-bold mb-3">Blessed by parents</p>
                  <p className="italic text-base leading-relaxed font-medium text-[#5d463c]">Son of Mr. Mathew M Scaria<br/>& Mrs. Rosily Mathew</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ENGAGEMENT DAY SECTION */}
        <section className="min-h-screen flex flex-col items-center justify-center py-32 px-8 text-center bg-[#f9f6f2]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 2 }}
            className="max-w-lg w-full"
          >
            <div className="space-y-8">
              <motion.div 
                initial={{ scale: 0.9 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse' }}
                className="inline-block p-5 bg-white rounded-full shadow-lg text-[#b58d4c]"
              >
                <Heart size={28} fill="currentColor" strokeWidth={0} />
              </motion.div>
              
              <div className="space-y-5">
                <p className="font-cinzel tracking-[0.5em] text-[#b58d4c] uppercase text-[12px] font-bold">The Promise of Love</p>
                <h2 className="text-5xl md:text-6xl font-playfair text-[#2c1e19] font-bold leading-tight">
                  14 February 2026
                </h2>
                <div className="flex items-center justify-center gap-6 py-4">
                   <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#b58d4c]/40" />
                   <p className="text-[#2c1e19] font-cinzel font-bold tracking-widest text-lg">SATURDAY • 12:00 PM</p>
                   <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#b58d4c]/40" />
                </div>
              </div>
            </div>

            <Countdown />
          </motion.div>
        </section>

        {/* VENUE SECTION */}
        <section className="min-h-screen flex flex-col items-center justify-center py-32 px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="w-full max-w-md space-y-16"
          >
            <div className="space-y-8">
              <motion.div 
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block text-[#b58d4c]"
              >
                <MapPin size={56} strokeWidth={1} />
              </motion.div>
              <div className="space-y-4">
                <h3 className="font-cinzel text-[#b58d4c] tracking-[0.4em] text-[12px] uppercase font-bold">The Engagement Venue</h3>
                <h2 className="text-4xl font-playfair text-[#2c1e19] leading-[1.4] font-semibold text-balance px-4">
                  St. Joseph's Syro Malabar Forane Church, Peruvanthanam
                </h2>
              </div>
            </div>

            <motion.a
              href="https://maps.app.goo.gl/dK8CyVtMfTM13gh3A"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-4 px-14 py-6 bg-[#2c1e19] text-white rounded-full font-cinzel tracking-[0.2em] text-[12px] font-bold shadow-[0_20px_40px_rgba(44,30,25,0.25)] transition-all hover:bg-[#b58d4c]"
            >
              <span>Explore Location</span>
              <MapPin size={18} />
            </motion.a>
          </motion.div>
        </section>

        {/* ENDING SECTION */}
        <section className="h-screen flex flex-col items-center justify-center text-center px-8 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-[#fdfbf9] to-transparent opacity-80 pointer-events-none" />
          
          <div className="space-y-16 z-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 0.2 }}
              transition={{ duration: 4 }}
              className="text-[#2c1e19]"
            >
              <Heart size={140} fill="currentColor" strokeWidth={0} />
            </motion.div>
            
            <div className="space-y-8">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 2 }}
                className="text-7xl font-great-vibes text-[#2c1e19]"
              >
                With Love & Blessings
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 0.7 }}
                transition={{ delay: 1.8, duration: 2 }}
                className="font-playfair italic text-[#2c1e19] text-xl tracking-wider font-medium"
              >
                Let our journey begin with your presence.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 2.5 }}
              className="pt-12 space-y-5"
            >
              <p className="font-cinzel tracking-[0.7em] text-[14px] text-[#b58d4c] uppercase font-bold">Anju & Jerin</p>
              <p className="font-montserrat tracking-[0.3em] text-[11px] text-[#2c1e19]/40 font-bold uppercase">St. Joseph's Church • 2026</p>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;
