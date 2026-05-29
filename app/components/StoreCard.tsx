'use client';
import { Store, CATEGORIES } from '../data/stores';
import { Star, MapPin, Phone, Globe, ExternalLink } from 'lucide-react';

interface Props {
  store: Store;
  onClick: () => void;
  featured?: boolean;
}

export default function StoreCard({ store, onClick, featured }: Props) {
  const cat = CATEGORIES[store.category];

  return (
    <div
      className="store-card card-glass"
      onClick={onClick}
      style={{ cursor: 'pointer' }}
    >
      <div className="accent-bar" style={{ background: store.accentColor }} />
      <div style={{ padding: '20px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 22 }}>{CATEGORIES[store.category].icon}</span>
              <span
                className="badge"
                style={{
                  background: store.accentColor + '20',
                  color: store.accentColor,
                  border: `1px solid ${store.accentColor}40`,
                }}
              >
                {cat.icon} {cat.label}
              </span>
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>
              {store.name}
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--text-muted)', fontSize: 13 }}>
              <MapPin size={13} />
              <span>{store.city}, {store.state}</span>
              {store.yearFounded && (
                <span style={{ marginLeft: 8, opacity: 0.6 }}>Est. {store.yearFounded}</span>
              )}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
              <Star size={14} fill={store.accentColor} color={store.accentColor} />
              <span style={{ fontWeight: 700, fontSize: 15 }}>{store.rating}</span>
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
              {store.reviews.toLocaleString()} reviews
            </div>
          </div>
        </div>

        {/* Description */}
        <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 14 }}>
          {store.description}
        </p>

        {/* Highlights */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
          {store.specialty.slice(0, 3).map((h, i) => (
            <span key={i} style={{
              fontSize: 11,
              padding: '4px 9px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 20,
              color: 'var(--text-muted)',
            }}>
              {h}
            </span>
          ))}
        </div>

        {/* Software badges */}
        {store.software && store.software.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 12 }}>
            {store.software.slice(0, 3).map((sw, i) => {
              const isPos  = sw.includes('POS') || sw.includes('Lightspeed Retail') || sw.includes('Vend');
              const isEcom = ['Shopify','Shopify Plus','WooCommerce','BigCommerce','Squarespace','Magento'].includes(sw);
              const isEmail = ['Mailchimp','Klaviyo','Constant Contact'].includes(sw);
              const isCrm  = sw.includes('Salesforce') || sw.includes('HubSpot');
              const c = isPos ? '#39ff14' : isEcom ? '#00e5ff' : isEmail ? '#ffb800' : isCrm ? '#b66dff' : 'rgba(255,255,255,0.4)';
              return (
                <span key={i} style={{ fontSize: 10, padding: '3px 8px', background: c+'15', border: `1px solid ${c}30`, borderRadius: 6, color: c, fontWeight: 700 }}>
                  {sw}
                </span>
              );
            })}
          </div>
        )}

        {/* Footer */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 12 }}>
          <div style={{ display: 'flex', gap: 12 }}>
            <a
              href={`tel:${store.phone}`}
              onClick={e => e.stopPropagation()}
              style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, textDecoration: 'none' }}
            >
              <Phone size={13} />
              <span style={{ display: 'none' }}>{store.phone}</span>
            </a>
            <a
              href={store.website}
              target="_blank"
              rel="noreferrer"
              onClick={e => e.stopPropagation()}
              style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, textDecoration: 'none' }}
            >
              <Globe size={13} />
            </a>
          </div>
          <button
            className="btn-ghost"
            style={{ fontSize: 11, padding: '5px 14px' }}
          >
            View Details <ExternalLink size={11} style={{ display: 'inline', marginLeft: 4 }} />
          </button>
        </div>
      </div>
    </div>
  );
}
