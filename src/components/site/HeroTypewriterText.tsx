'use client';

import { useState, useEffect } from 'react';

const words = [
  'Impactful Commercials',
  'Viral Reels & Shorts',
  'YouTube Long-Form Edits',
  'Photorealistic AI Ads',
  'Luxury Real Estate Tours',
  'Authority Personal Brands',
];

export function HeroTypewriterText() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  useEffect(() => {
    const targetWord = words[currentWordIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing forward
        setCurrentText(targetWord.substring(0, currentText.length + 1));
        setTypingSpeed(90);

        if (currentText.length + 1 === targetWord.length) {
          // Pause at end of word
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        // Deleting backward
        setCurrentText(targetWord.substring(0, currentText.length - 1));
        setTypingSpeed(45);

        if (currentText.length - 1 === 0) {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
          setTypingSpeed(300);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  return (
    <span className="inline-flex items-center">
      <span className="text-gradient-purple-blue drop-shadow-[0_0_25px_rgba(139,53,255,0.45)]">
        {currentText || '\u00A0'}
      </span>
      <span className="w-1 sm:w-1.5 h-8 sm:h-12 lg:h-14 bg-[#12BFFF] ml-1.5 rounded-full animate-pulse" />
    </span>
  );
}

