import React, { useEffect, useState } from 'react';
import type { Theme } from '../store';

interface Props {
  theme: Theme;
  onComplete: () => void;
}

const machineBootSequence = [
  "INITIALIZING CORE HEURISTICS...",
  "ESTABLISHING SECURE CONNECTION...",
  "BYPASSING FIREWALLS...",
  "ADMIN ACCESS: GRANTED.",
  "LOCATING ASSET..."
];

export const BootSequence: React.FC<Props> = ({ theme, onComplete }) => {
  const [text, setText] = useState('');
  
  useEffect(() => {
    if (theme === 'machine') {
      document.body.style.backgroundColor = '#000';
      let lineIndex = 0;
      let charIndex = 0;
      let currentText = '';
      
      const typeNext = () => {
        if (lineIndex < machineBootSequence.length) {
          if (charIndex < machineBootSequence[lineIndex].length) {
            currentText += machineBootSequence[lineIndex].charAt(charIndex);
            setText(currentText);
            charIndex++;
            setTimeout(typeNext, 30);
          } else {
            setTimeout(() => {
              currentText = '';
              setText(currentText);
              charIndex = 0;
              lineIndex++;
              typeNext();
            }, 800);
          }
        } else {
          onComplete();
        }
      };
      
      typeNext();
    } else {
      document.body.style.backgroundColor = '#FFF';
      setText('INITIALIZING');
      setTimeout(() => {
        onComplete();
      }, 1500);
    }
    
    return () => {
      // cleanup timeouts if unmounted
    };
  }, [theme, onComplete]);

  return (
    <div id="boot-sequence">
      <div 
        id="boot-text"
        style={theme === 'machine' ? { color: '#FFCC00', fontFamily: "'Courier Prime', monospace" } : { color: '#000', fontFamily: "'Arial Black', sans-serif" }}
      >
        <span>{text}</span>
        {theme === 'machine' && <span className="machine-blinking-cursor"></span>}
      </div>
    </div>
  );
};
