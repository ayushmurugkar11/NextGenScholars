import React from 'react';
import { benefits } from '../data/catalog';
export default function Benefits() {
  return <section className="benefits section" id="benefits"><div className="reveal"><div className="eyebrow">THE NEXTGEN EXPERIENCE</div><h2>Learning that stays with you.</h2></div><div className="benefit-grid">{benefits.map(([n,t,d]) => <article className="benefit reveal" key={n}><span className="benefit-num">{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div></section>;
}
