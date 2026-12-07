import {useRef} from 'react';
import {motion, useReducedMotion, useInView} from 'motion/react';
import {ArrowUp} from 'lucide-react';

export default function RamadanGreeting() {
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const visible = useInView(sectionRef, {once: true, amount: .15});
  const enter = (delay = 0) => ({
    initial: reduced ? false : {opacity: 0, y: 18},
    animate: reduced || visible ? {opacity: 1, y: 0} : {opacity: 0, y: 18},
    transition: {duration: .9, delay: reduced ? 0 : delay, ease: [.22, 1, .36, 1]},
  });
  return <section ref={sectionRef} className={`ramadan-greeting${visible ? " is-visible" : ""}`} aria-labelledby="ramadan-wish">
    <div className="greeting-sky" aria-hidden="true">
      <div className="greeting-orbit greeting-orbit-outer"/>
      <div className="greeting-orbit greeting-orbit-inner"/>
      {Array.from({length: 12}, (_, i) => <span key={i} className="greeting-star" style={{'--star-x': `${8 + (i * 29) % 85}%`, '--star-y': `${10 + (i * 17) % 76}%`, '--star-delay': `${i * .18}s`}}>✦</span>)}
      <svg className="greeting-crescent" viewBox="0 0 160 160" fill="none">
        <defs><mask id="greeting-moon-mask"><rect width="160" height="160" fill="white"/><circle cx="105" cy="55" r="57" fill="black"/></mask></defs>
        <circle cx="80" cy="80" r="62" fill="#ead09a" mask="url(#greeting-moon-mask)"/>
      </svg>
    </div>
    <div className="greeting-content">
      <motion.p {...enter(.1)} className="greeting-signature">MAISON HILAL VOUS SOUHAITE</motion.p>
      <motion.p {...enter(.25)} className="greeting-arabic" lang="ar" dir="rtl">رمضان مبارك</motion.p>
      <motion.h2 {...enter(.4)} id="ramadan-wish">Un beau mois de <em>Ramadan.</em></motion.h2>
      <motion.div {...enter(.65)} className="greeting-message">
        <p>Que ce mois béni illumine vos cœurs,<br className="greeting-break"/> apaise vos âmes et rassemble ceux que vous aimez.</p>
        <span className="greeting-rule" aria-hidden="true"/>
        <p className="greeting-closing">De la paix dans chaque foyer.<br/>De la générosité à chaque table.</p>
      </motion.div>
      <motion.a {...enter(.9)} className="greeting-link" href="#paniers">Partageons la beauté de ce mois <ArrowUp size={18} aria-hidden="true"/></motion.a>
    </div>
  </section>;
}
