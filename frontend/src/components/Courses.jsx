import React, { useRef, useState } from 'react';
import { curricula, studyNotes } from '../data/catalog';
import Arrow from './Arrow';
import './courses.css';

export default function Courses() {
  const [curriculum, setCurriculum] = useState(null);
  const [grade, setGrade] = useState('');
  const [subject, setSubject] = useState('');
  const library = useRef(null);
  const note = studyNotes[subject];

  function browse(item) {
    setCurriculum(item); setGrade(item.grades[0]); setSubject(item.subjects[0]);
    requestAnimationFrame(() => library.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
  function download() {
    const text = `${curriculum.name} · ${grade} · ${subject}\nSample revision notes\n\n${note.topic}\n${note.points.map(p => `• ${p}`).join('\n')}\n\nPractice\n${note.practice}\n`;
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    const link = document.createElement('a'); link.href = url; link.download = `${curriculum.id}-${grade}-${subject.toLowerCase()}-sample.txt`; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return <section className="courses section" id="courses">
    <div className="section-head reveal"><div><div className="eyebrow">STUDY MATERIALS</div><h2>Explore curricula</h2></div><p>Choose a curriculum to explore sample revision notes by subject.</p></div>
    <div className="course-grid">{curricula.map((item, i) => <article className="course-card curriculum-card" key={item.id}>
      <div className={`curriculum-cover ${item.color}`}><span className="cover-number">0{i + 1}</span><span className="cover-book" aria-hidden="true"><i/><b>✳</b></span><span className="cover-label">CURRICULUM</span></div>
      <div className="card-body"><div className="card-meta">{item.grades[0] === 'MYP' ? 'MYP · DP' : `Grades ${item.grades[0]}–${item.grades.at(-1)}`}</div><h3>{item.name}</h3><p>{item.fullName}</p><button className="card-link" onClick={() => browse(item)}>Browse materials <Arrow diagonal/></button></div>
    </article>)}</div>
    {curriculum && <div className="material-library" ref={library}>
      <div className="library-heading"><div><div className="eyebrow">SAMPLE LIBRARY</div><h3>{curriculum.name} study materials</h3></div><button className="close-library" onClick={() => setCurriculum(null)}>Close</button></div>
      <div className="library-filters"><label>Level<select value={grade} onChange={e => setGrade(e.target.value)}>{curriculum.grades.map(g => <option key={g} value={g}>{g === 'MYP' || g === 'DP' ? g : `Grade ${g}`}</option>)}</select></label>
      <label>Subject<select value={subject} onChange={e => setSubject(e.target.value)}>{curriculum.subjects.map(s => <option key={s}>{s}</option>)}</select></label></div>
      <article className="sample-note"><div className="card-meta">SAMPLE REVISION NOTE · {subject}</div><h4>{note.topic}</h4><ul>{note.points.map(p => <li key={p}>{p}</li>)}</ul><p><strong>Practice</strong> {note.practice}</p><button className="button dark" onClick={download}>Download sample notes <Arrow/></button></article>
      <p className="library-disclaimer">These introductory samples are shared across levels. Curriculum-specific lessons can be added as the library grows.</p>
    </div>}
  </section>;
}
