import { useState, useEffect } from 'react';

interface UseTypewriter {
  text: string;
  isDeleting: boolean;
  currentIndex: number;
}

const useTypewriter = (texts: string[], delay: number = 2000, typingSpeed: number = 100, deletingSpeed: number = 50) => {
  const [state, setState] = useState<UseTypewriter>({
    text: '',
    isDeleting: false,
    currentIndex: 0,
  });

  useEffect(() => {
    const currentText = texts[state.currentIndex];

    const timer = setTimeout(() => {
      if (!state.isDeleting) {
        // Typing forward
        if (state.text.length < currentText.length) {
          setState({
            ...state,
            text: currentText.substring(0, state.text.length + 1),
          });
          return;
        } else {
          // Finished typing, wait before deleting
          setTimeout(() => {
            setState({
              ...state,
              isDeleting: true,
            });
          }, delay);
          return;
        }
      } else {
        // Deleting backward
        if (state.text.length > 0) {
          setState({
            ...state,
            text: currentText.substring(0, state.text.length - 1),
          });
          return;
        } else {
          // Finished deleting, move to next text
          setState({
            text: '',
            isDeleting: false,
            currentIndex: (state.currentIndex + 1) % texts.length,
          });
          return;
        }
      }
    }, state.isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timer);
  }, [state, texts, delay, typingSpeed, deletingSpeed]);

  return state.text;
};

export default useTypewriter;