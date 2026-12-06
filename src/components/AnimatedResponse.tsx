import { useEffect, useState } from 'react';
import { renderWithBold } from '@/lib/renderWithBold';

interface AnimatedResponseProps {
  response: string;
  speed?: number; // Characters per second
}

export default function AnimatedResponse({ response, speed = 250 }: AnimatedResponseProps) {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  useEffect(() => {
    if (!response) {
      setDisplayText('');
      return;
    }
    
    // How much to show follows from the time elapsed, so slow devices and throttled
    // timers don't slow the typing down (setInterval can't tick faster than ~4ms)
    setIsTyping(true);
    setDisplayText('');

    let frame = 0;
    let start: number | null = null;
    const type = (now: number) => {
      start ??= now;
      const length = Math.floor(((now - start) / 1000) * speed);
      setDisplayText(response.slice(0, length));
      if (length < response.length) {
        frame = requestAnimationFrame(type);
      } else {
        setIsTyping(false);
      }
    };
    frame = requestAnimationFrame(type);

    return () => cancelAnimationFrame(frame);
  }, [response, speed]);
  
  return (
    <div className="relative">
      <div className="bg-white/80 dark:bg-gray-800/80 rounded-lg p-4 shadow-md backdrop-blur-sm text-gray-900 dark:text-gray-100 animate-fadeIn">
        <p className="whitespace-pre-wrap">{renderWithBold(displayText)}</p>
        {isTyping && (
          <span className="inline-block w-2 h-4 ml-1 bg-gray-900 dark:bg-gray-100 animate-blink" />
        )}
      </div>
    </div>
  );
}
