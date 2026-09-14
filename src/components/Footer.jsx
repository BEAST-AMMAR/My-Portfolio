import { useEffect, useState } from 'react';
import { PROFILE } from '../data.js';
import Magnetic from './Magnetic.jsx';

const toTop = () => {
  if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.4 });
  else window.scrollTo({ top: 0 });
};

export default function Footer() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  const phrase = ['LET’S WORK TOGETHER', 'LET’S SHIP AI', 'LET’S TALK'];
  const row = [...phrase, ...phrase, ...phrase];

  return (
    <footer className="footer">
      <div className="footer__mega" aria-hidden="true">
        <div className="footer__mega-track" style={{ animation: 'mq 22s linear infinite' }}>
          {row.map((p, i) => (
            <span className="footer__mega-item" key={i}>
              <span className={i % 2 ? 'out' : ''}>{p}</span><i />
            </span>
          ))}
        </div>
      </div>
      <div className="footer__row">
        <div className="footer__c">
          © 2026 Muhammad Ammar · Acharya Institute of Technology<br />
          BLR {time} IST — <a href={PROFILE.github} target="_blank" rel="noreferrer">@BEAST-AMMAR</a>
        </div>
        <div className="footer__logo">MA.</div>
        <Magnetic strength={0.3}>
          <a className="footer__top" href="#top" onClick={(e) => { e.preventDefault(); toTop(); }} data-cursor="UP">
            Back to Top ↑
          </a>
        </Magnetic>
      </div>
    </footer>
  );
}
