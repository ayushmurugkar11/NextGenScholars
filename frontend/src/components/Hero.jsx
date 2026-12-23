import React from 'react';
import Arrow from './Arrow';
import HeroArt from './HeroArt';
export default function Hero() {
  return <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> LEARNING FOR EVERY NEXT STEP</div><h1>Make room<br/>for <em>growth.</em></h1><p>Explore study materials and revision notes for leading school curricula, and learn at your own pace.</p><div className="hero-actions"><a className="button yellow" href="#courses">Explore materials <Arrow/></a><a className="text-link" href="#benefits">Why NextGen <Arrow diagonal/></a></div></div><div className="art-wrap"><HeroArt/></div></section>;
}
