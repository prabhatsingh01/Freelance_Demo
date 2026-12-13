import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects, stats } from '../data.js';

const filters = ['All', 'Websites', 'Web apps', 'E-commerce'];

export default function Home() {
  const [filter, setFilter] = useState('All');
  const [openId, setOpenId] = useState(null);

  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <section className="hero">
        <h1>We build websites that bring you customers.</h1>
        <p>
          Freelance MERN developers. Tell us what you need, and see below what we have already
          built for businesses like yours.
        </p>
        <div className="hero-actions">
          <Link to="/contact" className="btn">Start your project</Link>
          <a href="#work" className="btn ghost">See our work</a>
        </div>
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>
          ))}
        </ul>
      </section>

      <section id="work" className="work">
        <h2>Work we have done</h2>
        <div className="chips" role="tablist">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              className={filter === f ? 'chip active' : 'chip'}
              onClick={() => { setFilter(f); setOpenId(null); }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid">
          {shown.map((p) => {
            const open = openId === p.id;
            return (
              <button
                key={p.id}
                className={open ? 'card open' : 'card'}
                style={{ '--c': p.color }}
                onClick={() => setOpenId(open ? null : p.id)}
                aria-expanded={open}
              >
                <span className="card-top">{p.category}</span>
                <h3>{p.title}</h3>
                <p className="client">{p.client}</p>
                {open && (
                  <div className="details">
                    <p>{p.summary}</p>
                    <p><b>Result:</b> {p.result}</p>
                    <p className="tech">{p.tech.join(', ')}</p>
                  </div>
                )}
                <span className="more">{open ? 'Show less' : 'Show details'}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="cta">
        <h2>Have a project in mind?</h2>
        <Link to="/contact" className="btn">Tell us about it</Link>
      </section>
    </>
  );
}
