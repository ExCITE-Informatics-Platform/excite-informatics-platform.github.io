import React, { useState } from 'react';
import Link from '@docusaurus/Link';
import { modules, edges } from '../data/modules';
import { StdChip } from './Chips';

// Positions mirror the org README's diagram: clinical/research on the left,
// education on the right, course content bridging the two.
const POS = {
  wintehr:    { x: 20,  y: 20 },
  broadsea:   { x: 20,  y: 200 },
  classroom:  { x: 380, y: 20 },
  jupyterhub: { x: 380, y: 140 },
  courses:    { x: 380, y: 260 },
};
const W = 220, H = 64;

function anchor(key, side) {
  const p = POS[key];
  if (side === 'right') return [p.x + W, p.y + H / 2];
  if (side === 'left') return [p.x, p.y + H / 2];
  if (side === 'top') return [p.x + W / 2, p.y];
  return [p.x + W / 2, p.y + H]; // bottom
}

const EDGE_GEOM = {
  'classroom→jupyterhub': { from: 'bottom', to: 'top', lx: 396, ly: 116 },
  'jupyterhub→courses':   { from: 'bottom', to: 'top', lx: 396, ly: 236 },
  'courses→wintehr':      { from: 'left', to: 'right', lx: 310, ly: 150, curve: true, mid: true },
  'courses→broadsea':     { from: 'left', to: 'right', lx: 310, ly: 322, curve: true, mid: true },
  'wintehr→broadsea':     { from: 'bottom', to: 'top', lx: 36, ly: 150 },
};

export default function ModuleDiagram() {
  const [active, setActive] = useState('wintehr');
  const current = modules.find((m) => m.key === active);
  return (
    <div className="diagram">
      <svg viewBox="0 0 620 340" role="img" aria-label="How the five ExCITE modules connect">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--ex-ink-2)" />
          </marker>
        </defs>
        {edges.map((e) => {
          const g = EDGE_GEOM[`${e.from}→${e.to}`];
          const [x1, y1] = anchor(e.from, g.from);
          const [x2, y2] = anchor(e.to, g.to);
          const d = g.curve
            ? `M${x1} ${y1} C ${x1 - 40} ${y1}, ${x2 + 40} ${y2}, ${x2} ${y2}`
            : `M${x1} ${y1} L${x2} ${y2}`;
          return (
            <g key={`${e.from}-${e.to}`}>
              <path className="edge" d={d} />
              <text className="edge-label" x={g.lx} y={g.ly} textAnchor={g.mid ? 'middle' : 'start'}>{e.label}</text>
            </g>
          );
        })}
        {modules.map((m) => {
          const p = POS[m.key];
          const isActive = m.key === active;
          return (
            <g
              key={m.key}
              className={`node${isActive ? ' is-active' : ''}`}
              onMouseEnter={() => setActive(m.key)}
              onFocus={() => setActive(m.key)}
              onClick={() => setActive(m.key)}
              tabIndex={0}
              role="button"
              aria-pressed={isActive}
              aria-label={`${m.name}: ${m.role}`}
            >
              <rect x={p.x} y={p.y} width={W} height={H} rx="4" />
              <text x={p.x + 14} y={p.y + 27} fontWeight="600">{m.name}</text>
              <text className="role" x={p.x + 14} y={p.y + 46}>{m.role}</text>
            </g>
          );
        })}
      </svg>
      <div className="diagram__detail" aria-live="polite">
        <h3>{current.name}</h3>
        <div className="role">{current.role}</div>
        <p style={{ marginBottom: 0 }}>{current.tagline}</p>
        <div className="stds">{current.standards.map((s) => <StdChip key={s}>{s}</StdChip>)}</div>
        <div style={{ display: 'flex', gap: 14, fontSize: '0.9rem' }}>
          <Link to={`/platform#${current.key}`}>Details</Link>
          <Link to={current.docs}>Docs</Link>
          <a href={current.repo}>Repo</a>
        </div>
      </div>
    </div>
  );
}
