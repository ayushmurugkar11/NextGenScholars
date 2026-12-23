import React from 'react';
import Arrow from './Arrow';
export default function Header() {
  return <header><div className="nav-wrap"><a className="brand" href="#home"><span className="brand-mark">✳</span> NextGen Scholars Academy</a><nav aria-label="Main navigation"><a href="#home">Home</a><a href="#courses">Study materials</a><a href="#benefits">Benefits</a><a className="nav-contact" href="#contact">Contact us <Arrow diagonal/></a></nav></div></header>;
}
