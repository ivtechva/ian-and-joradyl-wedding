import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingData';
import { generateGoogleCalendarUrl } from '../utils/calendar';
import { HeroButterfly } from './FairyButterfliesLayer';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date(WEDDING_DETAILS.date.targetIso).getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000)
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const calendarUrl = generateGoogleCalendarUrl();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Calibrated shadow-lift tone curve so the couple's faces and attire brighten naturally without blowing out the sunlit trees */}
      <svg width="0" height="0" aria-hidden="true" className="absolute pointer-events-none">
        <defs>
          <filter id="hero-portrait-light" colorInterpolationFilters="sRGB">
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.000 0.089 0.168 0.241 0.311 0.377 0.439 0.496 0.550 0.600 0.646 0.688 0.728 0.765 0.800 0.832 0.864 0.894 0.923 0.954 0.987" />
              <feFuncG type="table" tableValues="0.000 0.089 0.168 0.241 0.311 0.377 0.439 0.496 0.550 0.600 0.646 0.688 0.728 0.765 0.800 0.832 0.864 0.894 0.923 0.954 0.987" />
              <feFuncB type="table" tableValues="0.000 0.089 0.168 0.241 0.311 0.377 0.439 0.496 0.550 0.600 0.646 0.688 0.728 0.765 0.800 0.832 0.864 0.894 0.923 0.954 0.987" />
            </feComponentTransfer>
            <feColorMatrix type="saturate" values="1.14" />
          </filter>
        </defs>
      </svg>

      {/* Background Photo & Soft Sunlit Scrim */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/prenup-trail.jpg"
          alt="Ian and Joradyl standing along a lush sunlit garden trail"
          className="w-full h-full object-cover object-[48%_38%] [filter:url(#hero-portrait-light)] transition-all duration-300 ease-out"
        />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#1f3326]/20 via-transparent to-transparent pointer-events-none" />

        <div className="absolute top-10 left-6 md:left-14 pointer-events-none z-10 animate-butterfly-1 opacity-85">
          <HeroButterfly size={32} color="#c4decb" secondaryColor="#6f997b" />
        </div>
        <div className="absolute top-16 right-6 md:right-16 pointer-events-none z-10 animate-butterfly-2 opacity-85">
          <HeroButterfly size={26} color="#fef08a" secondaryColor="#9ec5aa" />
        </div>
      </div>

      {/* Bottom Translucent Frosted Cream-Sage Card */}
      <div className="relative z-10 w-full min-h-screen flex flex-col justify-end items-center pb-8 pt-24 px-4 pointer-events-none">
        <div className="pointer-events-auto text-center px-6 py-6 md:px-10 md:py-8 bg-[#f6f9f6]/80 backdrop-blur-md border border-white/75 rounded-2xl shadow-[0_14px_40px_rgba(20,38,28,0.16)] animate-fade-in-up max-w-3xl w-full mx-4">
          <p className="text-primary/80 font-serif text-xs md:text-sm tracking-[0.3em] uppercase mb-2">
            {WEDDING_DETAILS.couple.topline}
          </p>

          <h1 className="font-script text-5xl md:text-7xl text-primary mb-2 drop-shadow-[0_1px_6px_rgba(255,255,255,0.85)]">
            {WEDDING_DETAILS.couple.combined}
          </h1>

          <p className="text-foreground/85 font-serif text-base md:text-lg tracking-wide mb-3">
            {WEDDING_DETAILS.couple.subtitle} • {WEDDING_DETAILS.date.fullDateString}
          </p>

          <div className="flex justify-center gap-2.5 md:gap-5 mb-5">
            {[
              { value: timeLeft.days, label: 'Days' },
              { value: timeLeft.hours, label: 'Hours' },
              { value: timeLeft.minutes, label: 'Mins' },
              { value: timeLeft.seconds, label: 'Secs' }
            ].map((item) => (
              <div key={item.label} className="text-center">
                <div className="bg-sage-light/45 backdrop-blur-sm rounded-lg py-1.5 px-3 md:py-2 md:px-4 min-w-[50px] md:min-w-[65px] border border-primary/20">
                  <span className="font-serif text-xl md:text-2xl text-primary font-semibold tabular-nums">
                    {item.value.toString().padStart(2, '0')}
                  </span>
                </div>
                <p className="text-muted-foreground text-[10px] md:text-xs mt-1 font-sans tracking-wider uppercase">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <a
              href={calendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Add to Google Calendar"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-sans font-medium px-8 py-2.5 rounded-full transition-all duration-300 hover:shadow-[var(--shadow-elevated)] tracking-wide uppercase text-xs sm:text-sm cursor-pointer shadow-md hover:scale-105 active:scale-95"
            >
              <Calendar className="w-4 h-4 shrink-0" />
              <span>Save the Date</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
