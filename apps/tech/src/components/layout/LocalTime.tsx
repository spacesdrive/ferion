import { useEffect, useState } from 'react';

const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });

// my local time, so a visitor knows whether I'm likely awake
export default function LocalTime() {
  const [time, setTime] = useState(() => clock.format(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => setTime(clock.format(new Date())), 30_000);
    return () => clearInterval(timer);
  }, []);

  return <span className="tabular-nums">{time} in Bengaluru</span>;
}
