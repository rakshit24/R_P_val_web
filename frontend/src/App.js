import React, { useState, useEffect, useRef } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Camera, Upload, X, ChevronRight, ArrowRight, Sparkles } from "lucide-react";

// Audio component for FRED again.. style music
const useAudio = () => {
  const audioRef = useRef(null);
  
  const playMusic = () => {
    if (!audioRef.current) {
      // Using a romantic electronic track similar to FRED again.. style
      audioRef.current = new Audio("/music/Fred_again.._-_adore_u_(mp3.pm).mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
    }
    audioRef.current.play().catch(e => console.log("Audio play failed:", e));
  };
  
  return { playMusic };
};

// Countdown Component
const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  
  useEffect(() => {
    const valentinesDay = new Date('2026-02-14T00:00:00');
    
    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = valentinesDay - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };
    
    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);
  
  return (
    <div className="countdown-container" data-testid="countdown-timer">
      <h3 className="countdown-title">Countdown to Valentine's Day</h3>
      <div className="countdown-boxes">
        {[['days', timeLeft.days], ['hours', timeLeft.hours], ['minutes', timeLeft.minutes], ['seconds', timeLeft.seconds]].map(([label, value]) => (
          <div key={label} className="countdown-box">
            <span className="countdown-number">{String(value).padStart(2, '0')}</span>
            <span className="countdown-label">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Page 1: Welcome/Intro Page
const WelcomePage = ({ onNext }) => {
  return (
    <motion.div 
      className="page welcome-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -100 }}
      data-testid="welcome-page"
    >
      <div className="welcome-bg">
        <img 
          src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=1920&q=80" 
          alt="Romantic background" 
          className="welcome-bg-image"
        />
        <div className="welcome-overlay"></div>
      </div>
      
      <div className="welcome-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Sparkles className="welcome-sparkle" size={40} />
        </motion.div>
        
        <motion.h1 
          className="welcome-title"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Hola.. <span className="name-highlight">Stupido</span>...
        </motion.h1>
        
        <motion.p 
          className="welcome-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          I have something special for you
        </motion.p>
        
        <motion.button
          className="next-btn pulse-btn"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          data-testid="start-btn"
        >
          Open <ChevronRight size={20} />
        </motion.button>
      </div>
      
      <FloatingHeartsLight />
    </motion.div>
  );
};

// Page 2: Love Letter Page
const LoveLetterPage = ({ onNext }) => {
  const [isRevealed, setIsRevealed] = useState(false);
  
  return (
    <motion.div 
      className="page letter-page"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      data-testid="letter-page"
    >
      <div className="letter-page-content">
        <motion.h2 
          className="page-heading"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          A Letter From My Heart
        </motion.h2>
        
        <motion.div
          className={`letter-envelope ${isRevealed ? 'opened' : ''}`}
          initial={{ scale: 0.8, rotateY: -30 }}
          animate={{ scale: 1, rotateY: 0 }}
          transition={{ delay: 0.5, type: "spring" }}
        >
          {!isRevealed ? (
            <motion.div 
              className="envelope-front"
              onClick={() => setIsRevealed(true)}
              whileHover={{ scale: 1.02 }}
              data-testid="envelope-btn"
            >
              <Heart className="envelope-heart" fill="#E11D48" size={40} />
              <p className="envelope-label">Get ready for a blast</p>
            </motion.div>
          ) : (
            <motion.div 
              className="letter-content"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="letter-paper">
                <div className="letter-header">
                  <Heart className="letter-heart" fill="#E11D48" size={24} />
                  <span className="letter-date">February 2026</span>
                </div>
                
                <p className="letter-greeting">My Lil Negi,</p>
                
                <div className="letter-body">
                  <p>
                    It’s kind of wild that a random house party in August 2024 at my apartment turned into
                    the best plot twist of my life. Somewhere between the music, the chaos, and probably
                    you being the most creative person in the room, I had no idea I was meeting my future
                    favorite human.
                  </p>
                  <p>
                    And then January 2025 happened… and suddenly “seeing each other” upgraded to
                    “official,” which honestly just meant I got to publicly admit what I already knew: I really,
                    really like you.
                  </p>
                  <p>
                    You, with your Creative brain that sees the world in colors I didn’t even know
                    existed. You, who introduced me to incredible things, ideas, places, and feelings I didn’t
                    know I was missing. You, who somehow make even doing nothing feel like the best plan.
                    I love that we bond over Fred again.. like it’s our unofficial relationship soundtrack. I love
                    that you love chocolates and sugar even though I pretend to be your self-appointed
                    nutrition police. (It’s only because I plan on keeping you around for a very, very long
                    time.)
                  </p>
                  <p>
                    You make my life softer, louder, brighter, and way more interesting.
                    So here’s to us. From house party strangers to being my lil POOPIE.
                  </p>
                </div>
                
                <div className="letter-signature">
                  <p className="signature-text">Forever your slightly annoying but very devoted boyfriend ❤️</p>
                  <p className="signature-name">Rakshit</p>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
        
        {isRevealed && (
          <motion.button
            className="next-btn"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            data-testid="letter-next-btn"
          >
            Continue <ArrowRight size={20} />
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

// Page 3: Photo Gallery Page
const GalleryPage = ({ onNext, uploadedPhotos, setUploadedPhotos }) => {
  const fileInputRef = useRef(null);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  
  const stockPhotos = [
    { url: "/photos/p5.jpg", caption: "WHO IS THIS" },
    { url: "/photos/p3.jpg", caption: "MY Little Landu" },
    { url: "/photos/p2.jpg", caption: "Powered by MTA!!" },
    { url: "/photos/p6.jpg", caption: "USSSS!!!!!" },
  ];
  
  const allPhotos = [...stockPhotos, ...uploadedPhotos];
  
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedPhotos(prev => [...prev, {
          url: event.target.result,
          caption: "Our Memory",
          isUploaded: true
        }]);
      };
      reader.readAsDataURL(file);
    });
  };
  
  const nextPhoto = () => {
    if (currentPhotoIndex < allPhotos.length - 1) {
      setCurrentPhotoIndex(prev => prev + 1);
    }
  };
  
  const prevPhoto = () => {
    if (currentPhotoIndex > 0) {
      setCurrentPhotoIndex(prev => prev - 1);
    }
  };
  
  return (
    <motion.div 
      className="page gallery-page"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      data-testid="gallery-page"
    >
      <div className="gallery-page-content">
        <motion.h2 
          className="page-heading"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Our Precious Memories
        </motion.h2>
        <p className="gallery-subtitle">Every moment with you is a treasure</p>
        
        <div className="photo-showcase">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPhotoIndex}
              className="showcase-polaroid"
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
              transition={{ duration: 0.4 }}
            >
              <img src={allPhotos[currentPhotoIndex]?.url} alt={allPhotos[currentPhotoIndex]?.caption} />
              <p className="polaroid-caption">{allPhotos[currentPhotoIndex]?.caption}</p>
            </motion.div>
          </AnimatePresence>
          
          <div className="photo-nav">
            <button 
              className="photo-nav-btn" 
              onClick={prevPhoto} 
              disabled={currentPhotoIndex === 0}
              data-testid="prev-photo-btn"
            >
              ‹
            </button>
            <span className="photo-counter">{currentPhotoIndex + 1} / {allPhotos.length}</span>
            <button 
              className="photo-nav-btn" 
              onClick={nextPhoto} 
              disabled={currentPhotoIndex === allPhotos.length - 1}
              data-testid="next-photo-btn"
            >
              ›
            </button>
          </div>
        </div>
        
        <div className="gallery-actions">
          <button 
            className="upload-btn"
            onClick={() => fileInputRef.current?.click()}
            data-testid="upload-photo-btn"
          >
            <Upload size={18} /> Add Your Photo
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileUpload}
            className="hidden-input"
          />
        </div>
        
        <motion.button
          className="next-btn"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          data-testid="gallery-next-btn"
        >
          The Big Question <Heart size={18} fill="#fff" />
        </motion.button>
      </div>
    </motion.div>
  );
};

// Page 4: Proposal Page
const ProposalPage = ({ onYes }) => {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noTextIndex, setNoTextIndex] = useState(0);
  const noTexts = ["No", "Are you sure?", "Really?", "Prakriti please!", "Don't do this!", "Just click Yes!"];
  
  const handleNoHover = () => {
    const randomX = (Math.random() - 0.5) * 250;
    const randomY = (Math.random() - 0.5) * 150;
    setNoButtonPosition({ x: randomX, y: randomY });
    setNoTextIndex(prev => Math.min(prev + 1, noTexts.length - 1));
  };
  
  return (
    <motion.div 
      className="page proposal-page"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 1.5 }}
      data-testid="proposal-page"
    >
      <div className="proposal-page-content">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <Heart className="big-heart" fill="#E11D48" size={80} />
        </motion.div>
        
        <motion.h2 
          className="proposal-question"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="nickname-inline">Lil Negi</span>,
          <br />
          Will You Be My Valentine?
        </motion.h2>
        
        <div className="proposal-buttons">
          <motion.button
            className="yes-button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onYes}
            data-testid="yes-button"
          >
            YES! <Heart fill="white" size={20} />
          </motion.button>
          
          <motion.button
            className="no-button"
            animate={{ x: noButtonPosition.x, y: noButtonPosition.y }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoHover}
            onClick={handleNoHover}
            data-testid="no-button"
          >
            {noTexts[noTextIndex]}
          </motion.button>
        </div>
      </div>
      
      <FloatingHeartsLight />
    </motion.div>
  );
};

// Page 5: Celebration Page
const CelebrationPage = ({ playMusic }) => {
  useEffect(() => {
    // Play music
    playMusic();
    
    // Fire confetti
    const duration = 5000;
    const end = Date.now() + duration;
    
    const colors = ['#E11D48', '#FF6B9D', '#FFB6C1', '#D4AF37', '#FFFFFF'];
    
    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });
      
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
    
    // Heart burst from center
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: colors,
      shapes: ['circle']
    });
  }, [playMusic]);
  
  return (
    <motion.div 
      className="page celebration-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      data-testid="celebration-page"
    >
      <div className="celebration-page-content">
        <motion.div 
          className="celebration-hearts"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                delay: i * 0.2 
              }}
            >
              <Heart className="floating-heart" fill="#E11D48" size={30 + i * 10} />
            </motion.div>
          ))}
        </motion.div>
        
        <motion.h1 
          className="celebration-title"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", delay: 0.3 }}
        >
          She Said YES!
        </motion.h1>
        
        <motion.p 
          className="celebration-names"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Rakshit & Lil Negi
        </motion.p>
        
        <motion.p 
          className="celebration-message"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Get ready for the most romantic Valentine's Day ever!
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <Countdown />
        </motion.div>
        
        <motion.div 
          className="celebration-final"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
        >
          <Heart fill="#E11D48" size={24} />
          <span>See you on Valentine's Day!</span>
          <Heart fill="#E11D48" size={24} />
        </motion.div>
      </div>
      
      <FloatingHeartsLight />
    </motion.div>
  );
};

// Floating Hearts Background (Light version)
const FloatingHeartsLight = () => {
  return (
    <div className="floating-hearts-bg">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="bg-heart"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`
          }}
          animate={{ 
            y: [window.innerHeight + 50, -100],
          }}
          transition={{ 
            duration: 8 + Math.random() * 8,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear"
          }}
        >
          <Heart fill="rgba(225, 29, 72, 0.15)" size={15 + Math.random() * 25} />
        </motion.div>
      ))}
    </div>
  );
};

// Main Valentine Page with Page Navigation
const ValentinePage = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [uploadedPhotos, setUploadedPhotos] = useState([]);
  const { playMusic } = useAudio();
  
  const nextPage = () => setCurrentPage(prev => prev + 1);
  
  const handleYes = () => {
    setCurrentPage(4); // Go to celebration
  };
  
  const pages = [
    <WelcomePage key="welcome" onNext={nextPage} />,
    <LoveLetterPage key="letter" onNext={nextPage} />,
    <GalleryPage 
      key="gallery" 
      onNext={nextPage} 
      uploadedPhotos={uploadedPhotos}
      setUploadedPhotos={setUploadedPhotos}
    />,
    <ProposalPage key="proposal" onYes={handleYes} />,
    <CelebrationPage key="celebration" playMusic={playMusic} />
  ];
  
  return (
    <div className="valentine-app" data-testid="valentine-app">
      <AnimatePresence mode="wait">
        {pages[currentPage]}
      </AnimatePresence>
      
      {/* Progress dots */}
      {currentPage < 4 && (
        <div className="progress-dots">
          {[0, 1, 2, 3].map((i) => (
            <div 
              key={i} 
              className={`dot ${i === currentPage ? 'active' : ''} ${i < currentPage ? 'completed' : ''}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ValentinePage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
