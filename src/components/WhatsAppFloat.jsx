import React from 'react';
import { RiWhatsappLine } from 'react-icons/ri';
import { WHATSAPP_CTA } from '../constants/links';

// ─── WhatsAppFloat ────────────────────────────────────────────────────────────
// Fixed floating WhatsApp button visible on all sections.

function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_CTA}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position:       'fixed',
        bottom:         28,
        right:          28,
        zIndex:         50,
        width:          56,
        height:         56,
        borderRadius:   '50%',
        background:     '#25D366',
        color:          '#fff',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        fontSize:       28,
        textDecoration: 'none',
        boxShadow:      '0 4px 24px rgba(37, 211, 102, 0.4)',
        animation:      'float 3s ease-in-out infinite',
        transition:     'transform var(--transition)',
      }}
      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
    >
      <RiWhatsappLine />
    </a>
  );
}

export default WhatsAppFloat;
