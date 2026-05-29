'use client';
import { Store, CATEGORIES } from '../data/stores';
import { X, Star, MapPin, Phone, Globe, Calendar, CheckCircle, ExternalLink } from 'lucide-react';

interface Props {
  store: Store | null;
  onClose: () => void;
}

export default function StoreModal({ store, onClose }: Props) {
  if (!store) return null;
  const cat = CATEGORIES[store.category];

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(0,0,0,0.85)',
        backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px',
      }}
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: 640,
          maxHeight: '90vh',
          overflowY: 'auto',
          background: '#12121a',
          border: `1px solid ${store.accentColor}40`,
          borderRadius: 20,
          boxShadow: `0 0 60px ${store.accentColor}20`,
        }}
      >
        {/* Top accent bar */}
        <div style={{ height: 4, background: store.accentColor, borderRadius: '20px 20px 0 0' }} />

        {/* Header */}
        <div style={{ padding: '24px 28px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 36 }}>{CATEGORIES[store.category].icon}</span>
                <div>
                  <span
                    className="badge"
                    style={{
                      background: store.accentColor + '20',
                      color: store.accentColor,
                      border: `1px solid ${store.accentColor}50`,
                      marginBottom: 6,
                      display: 'inline-flex',
                    }}
                  >
                    {cat.icon} {cat.label}
                  </span>
                  <h2 style={{ fontSize: 24, fontWeight: 800, color: '#fff' }}>{store.name}</h2>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 10, padding: '8px',
                cursor: 'pointer', color: '#fff',
                display: 'flex', alignItems: 'center',
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Rating + Location row */}
          <div style={{ display: 'flex', gap: 20, marginBottom: 20, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16}
                  fill={i < Math.floor(store.rating) ? store.accentColor : 'transparent'}
                  color={store.accentColor}
                />
              ))}
              <span style={{ fontWeight: 700, fontSize: 16, color: '#fff' }}>{store.rating}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>({store.reviews.toLocaleString()} reviews)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)', fontSize: 13 }}>
              <MapPin size={14} color={store.accentColor} />
              <span style={{ color: '#fff' }}>{store.city}, {store.state}</span>
              <span style={{ color: 'rgba(255,255,255,0.3)' }}>•</span>
              <span>{store.country}</span>
            </div>
            {store.yearFounded && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--text-muted)', fontSize: 13 }}>
                <Calendar size={14} color={store.accentColor} />
                <span>Est. {store.yearFounded}</span>
              </div>
            )}
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '0 28px 28px' }}>
          {/* Description */}
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'rgba(255,255,255,0.75)', marginBottom: 24 }}>
            {store.description}
          </p>

          {/* Highlights */}
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: store.accentColor, marginBottom: 12 }}>
              What Makes It Special
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {store.specialty.map((h, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle size={16} color={store.accentColor} />
                  <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)' }}>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Specialties */}
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: store.accentColor, marginBottom: 12 }}>
              Specialties
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {store.specialty.map((s, i) => (
                <span key={i} style={{
                  fontSize: 13, padding: '6px 14px',
                  background: store.accentColor + '15',
                  border: `1px solid ${store.accentColor}30`,
                  borderRadius: 20,
                  color: store.accentColor,
                  fontWeight: 600,
                }}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Software Stack */}
          {store.software && store.software.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: store.accentColor, marginBottom: 12 }}>
                💻 Tech Stack
              </h3>
              <div style={{
                background: 'rgba(255,255,255,0.03)',
                border: `1px solid ${store.accentColor}25`,
                borderRadius: 12,
                padding: '14px 16px',
                display: 'flex', flexWrap: 'wrap', gap: 10,
              }}>
                {store.software.map((sw, i) => {
                  const swIcons: Record<string, string> = {
                    'Shopify': '🛒', 'Shopify Plus': '🛒', 'WooCommerce': '🛒', 'BigCommerce': '🛒', 'Squarespace': '🌐', 'Magento': '🛒',
                    'Lightspeed Retail': '⚡', 'Lightspeed Golf': '⛳', 'Vend by Lightspeed': '⚡',
                    'Square POS': '◻️', 'Clover POS': '🍀', 'Toast POS': '🟧',
                    'Salesforce': '☁️', 'Salesforce CRM': '☁️', 'Salesforce Commerce Cloud': '☁️',
                    'HubSpot': '🧡', 'Mailchimp': '🐒', 'Klaviyo': '📧', 'Constant Contact': '📮',
                    'QuickBooks': '💰', 'NetSuite': '📊', 'Oracle Retail': '🔴', 'Oracle NetSuite': '📊',
                    'SAP Retail': '🔵', 'Microsoft Dynamics 365': '🪟', 'Epicor Retail': '🟣',
                    'FareHarbor': '⚓', 'Checkfront': '📅', 'Rezdy': '📋',
                    'RTP One': '🎿', 'GolfNow': '⛳', 'Stripe': '💳', 'Twilio': '📱',
                  };
                  const icon = swIcons[sw] || '🔧';
                  const isPos  = ['Square POS','Lightspeed Retail','Lightspeed Golf','Clover POS','Toast POS','Vend by Lightspeed'].includes(sw);
                  const isEcom = ['Shopify','Shopify Plus','WooCommerce','BigCommerce','Squarespace','Magento'].includes(sw);
                  const isEmail = ['Mailchimp','Klaviyo','Constant Contact'].includes(sw);
                  const isCrm  = sw.includes('Salesforce') || sw.includes('HubSpot');
                  const tagColor = isPos ? '#39ff14' : isEcom ? '#00e5ff' : isEmail ? '#ffb800' : isCrm ? '#b66dff' : store.accentColor;
                  return (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, background: tagColor + '12', border: `1px solid ${tagColor}30`, borderRadius: 8, padding: '6px 12px' }}>
                      <span style={{ fontSize: 14 }}>{icon}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: tagColor }}>{sw}</span>
                    </div>
                  );
                })}
              </div>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', marginTop: 8 }}>
                🟢 POS &nbsp;·&nbsp; 🔵 E-Commerce &nbsp;·&nbsp; 🟡 Email / CRM
              </p>
            </div>
          )}

          {/* Contact Info */}
          <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 14,
            padding: '18px 20px',
            marginBottom: 24,
          }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: store.accentColor, marginBottom: 14 }}>
              Contact & Location
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <MapPin size={16} color={store.accentColor} />
                <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)' }}>{store.address}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Phone size={16} color={store.accentColor} />
                <a href={`tel:${store.phone}`} style={{ fontSize: 14, color: store.accentColor, textDecoration: 'none' }}>
                  {store.phone}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Globe size={16} color={store.accentColor} />
                <a href={store.website} target="_blank" rel="noreferrer" style={{ fontSize: 14, color: store.accentColor, textDecoration: 'none' }}>
                  {store.website.replace('https://', '')}
                </a>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: 12 }}>
            <a
              href={store.website}
              target="_blank"
              rel="noreferrer"
              style={{ flex: 1, textDecoration: 'none' }}
            >
              <button className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <Globe size={16} />
                Visit Website
                <ExternalLink size={14} />
              </button>
            </a>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(store.address)}`}
              target="_blank"
              rel="noreferrer"
              style={{ flex: 1, textDecoration: 'none' }}
            >
              <button className="btn-ghost" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <MapPin size={16} />
                Get Directions
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
