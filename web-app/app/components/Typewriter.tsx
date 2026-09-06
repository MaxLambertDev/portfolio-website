'use client';

import { useState, useEffect } from 'react';

interface TypewriterProps {
  speed?: number;
  className?: string;
  showCursor?: boolean;
  cursorChar?: string;
}

export default function Typewriter({ 
  speed = 100, 
  className = '', 
  showCursor = true,
  cursorChar = '|'
}: TypewriterProps) { 
  const [displayedText, setDisplayedText] = useState('');
  const [letterIndex, setLetterIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [deleteWord, setDeleteWord] = useState(false);
  //List of words that the typewriter effect will loop through
  const stringList = ["Full-Stack Developer", "Cloud Developer", "Solutions Architect"]
  
  //Start at an index of 0 within the list
  let text = stringList[wordIndex]
  
  //Use effect that spins on mount, essentially a while loop
  useEffect(() => {

    if (!deleteWord && letterIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[letterIndex]);
        setLetterIndex(prev => prev + 1);
      }, speed);
      
      return () => clearTimeout(timeout);
    }

    else if (deleteWord && letterIndex > 0) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev.slice(0, -1))
        setLetterIndex(prev => prev - 1)
      }, speed);
      return () => clearTimeout(timeout);
    }

    else if (deleteWord && letterIndex == 0){
        if (wordIndex >= 2) {
            setWordIndex(0)
        }
        else {
            setWordIndex(prev => prev + 1)
        }
        setDeleteWord(false)
    }
    else {
        setTimeout(() => {
        setDeleteWord(true);
        console.log("wait for deletion")
        }, 7000);
    }
    console.log(letterIndex)

  }, [letterIndex, text, speed, deleteWord, wordIndex]);

  return (
    <span className={className}>
      {displayedText}
      {showCursor && <span className="typewriter-cursor">{cursorChar}</span>}
      <style jsx>{`
        .typewriter-cursor {
          display: inline-block;
          animation: blink 1s infinite;
        }
        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
      `}</style>
    </span>
  );
}