import React from 'react';
import { SiReact, SiFirebase, SiNodedotjs, SiTailwindcss, SiJavascript, SiExpress } from 'react-icons/si';
import stackData from '../data/stack';

// Map icon string names to actual icon components
const ICON_MAP = {
  SiReact:       <SiReact />,
  SiFirebase:    <SiFirebase />,
  SiNodedotjs:   <SiNodedotjs />,
  SiExpress:     <SiExpress />,
  SiTailwindcss: <SiTailwindcss />,
  SiJavascript:  <SiJavascript />,
};

// Duplicate items so the marquee loops seamlessly
const MARQUEE_ITEMS = [...stackData, ...stackData];

// ─── TechMarquee ─────────────────────────────────────────────────────────────
function TechMarquee() {
  return (
    <div style={{
      overflow:    'hidden',
      borderTop:   '1px solid var(--border)',
      borderBottom:'1px solid var(--border)',
      padding:     '20px 0',
      background:  'var(--bg2)',
    }}>
      <div style={{
        display:   'flex',
        animation: 'marquee 18s linear infinite',
        width:     'max-content',
      }}>
        {MARQUEE_ITEMS.map((item, index) => (
          <div
            key={index}
            style={{
              display:    'flex',
              alignItems: 'center',
              gap:        10,
              padding:    '0 32px',
              color:      'var(--text2)',
              fontSize:   14,
              fontWeight: 500,
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ color: 'var(--yellow)', fontSize: 20 }}>
              {ICON_MAP[item.icon]}
            </span>
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TechMarquee;
