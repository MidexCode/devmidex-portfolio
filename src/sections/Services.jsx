import React from 'react';
import { RiCodeSSlashLine, RiSmartphoneLine, RiArrowRightUpLine } from 'react-icons/ri';
import SectionTitle from '../components/SectionTitle';
import servicesData from '../data/services';
import { WHATSAPP_CTA } from '../constants/links';

// Map icon name strings from data to actual components
const ICON_MAP = {
  code:   <RiCodeSSlashLine />,
  mobile: <RiSmartphoneLine />,
};

// ─── Services ────────────────────────────────────────────────────────────────
function Services() {
  return (
    <section id="services" style={{ padding: '100px 5%' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <SectionTitle
          label="What I Do"
          title="Services I Offer"
          subtitle="From a single landing page to a full mobile app — I build what your business needs."
        />

        <div style={{
          display:               'grid',
          gridTemplateColumns:   'repeat(auto-fit, minmax(300px, 1fr))',
          gap:                   24,
        }}>
          {servicesData.map((service, index) => (
            <div
              key={index}
              style={{
                background:   'var(--card-bg)',
                border:       '1px solid var(--border)',
                borderRadius: 24,
                padding:      36,
                transition:   'all var(--transition)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--yellow)';
                e.currentTarget.style.transform   = 'translateY(-4px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.transform   = 'translateY(0)';
              }}
            >
              {/* Icon */}
              <div style={{
                width:          56,
                height:         56,
                borderRadius:   8,
                background:     'var(--tag-bg)',
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                fontSize:       28,
                color:          'var(--yellow)',
                marginBottom:   24,
              }}>
                {ICON_MAP[service.iconName]}
              </div>

              {/* Title */}
              <h3 style={{
                fontFamily:   'var(--font-display)',
                fontSize:     22,
                fontWeight:   700,
                color:        'var(--text)',
                marginBottom: 12,
              }}>
                {service.title}
              </h3>

              {/* Description */}
              <p style={{
                color:        'var(--text2)',
                fontSize:     15,
                lineHeight:   1.7,
                marginBottom: 24,
                fontWeight:   300,
              }}>
                {service.description}
              </p>

              {/* Tech tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {service.tags.map(tag => (
                  <span
                    key={tag}
                    style={{
                      background:   'var(--bg2)',
                      border:       '1px solid var(--border2)',
                      borderRadius: 100,
                      padding:      '4px 12px',
                      fontSize:     12,
                      fontWeight:   500,
                      color:        'var(--text2)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA link */}
              <a
                href={WHATSAPP_CTA}
                target="_blank"
                rel="noreferrer"
                style={{
                  display:        'inline-flex',
                  alignItems:     'center',
                  gap:            6,
                  color:          'var(--yellow)',
                  fontSize:       14,
                  fontWeight:     600,
                  textDecoration: 'none',
                  marginTop:      28,
                  transition:     'gap var(--transition)',
                }}
                onMouseEnter={e => (e.currentTarget.style.gap = '10px')}
                onMouseLeave={e => (e.currentTarget.style.gap = '6px')}
              >
                Get Started <RiArrowRightUpLine />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
