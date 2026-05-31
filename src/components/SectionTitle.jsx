import React from 'react';

// ─── SectionTitle ─────────────────────────────────────────────────────────────
// Reusable section header used across all sections.
// Props:
//   label (string)  — small uppercase tag above the title e.g. "About Me"
//   title (node)    — main heading, can include JSX like <br /> for line breaks
//   subtitle (string) — optional muted paragraph below the title

function SectionTitle({ label, title, subtitle }) {
  return (
    <div style={{ marginBottom: 56 }}>
      {/* Label pill */}
      <div style={{
        display:      'inline-flex',
        alignItems:   'center',
        gap:          8,
        background:   'var(--tag-bg)',
        border:       '1px solid var(--border2)',
        borderRadius: 100,
        padding:      '5px 14px',
        marginBottom: 20,
      }}>
        <span style={{
          color:          'var(--tag-text)',
          fontSize:       12,
          fontWeight:     600,
          textTransform:  'uppercase',
          letterSpacing:  '0.08em',
        }}>
          {label}
        </span>
      </div>

      {/* Main heading */}
      <h2 style={{
        fontFamily:    'var(--font-display)',
        fontSize:      'clamp(28px, 4vw, 48px)',
        fontWeight:    800,
        letterSpacing: '-0.03em',
        color:         'var(--text)',
        lineHeight:    1.1,
        marginBottom:  subtitle ? 16 : 0,
      }}>
        {title}
      </h2>

      {/* Optional subtitle */}
      {subtitle && (
        <p style={{
          color:      'var(--text2)',
          fontSize:   17,
          maxWidth:   540,
          fontWeight: 300,
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;
