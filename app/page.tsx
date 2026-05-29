'use client';

import { useState, useMemo } from 'react';
import { STORES, CATEGORIES, StoreCategory, Store } from './data/stores';
import StoreCard from './components/StoreCard';
import StoreModal from './components/StoreModal';
import dynamic from 'next/dynamic';
const LeafletMap = dynamic(() => import('./components/LeafletMap'), { ssr: false });
import { Search, Map, Grid3X3, Zap, Globe, Star, TrendingUp, X } from 'lucide-react';

const TICKER_ITEMS = [
  '🚲 Blazing Saddles SF', '⛷️ Alpenglow Tahoe', '🎾 Game Set Match DC',
  '⛳ Golf Town Toronto', '🏔️ evo Seattle', '🚵 BIXI Montreal', '🏸 RacquetGuys Canada',
  '⛷️ Christy Sports Vail', '🎾 Avanti Sports Seattle', '⛳ PGA Tour Superstore',
  '🚲 Citi Bike NYC', '🎾 Merchant of Tennis', '🏔️ Neptune Mountaineering Boulder',
  '🚲 Divvy Bikes Chicago', '⛷️ evo Denver', '⛳ Five Iron Golf NYC',
  '🚲 Bike Share Toronto', '⛷️ Mountain Magic Banff', '🎾 Pickleball Central Seattle',
  '⛳ Pinehurst Golf Shop', '🚲 Spokes Bicycle Vancouver', '⛷️ Sturtevants Sun Valley',
  '🎾 Phat Tire Bentonville', '🚲 Biki Honolulu', '⛳ Heritage Golf Calgary',
  '⛷️ Ski Mont-Tremblant QC', '🚲 COAST Bikeshare Charleston', '🎾 Tennis Giant Montreal',
];

export default function Home() {
  const [view, setView] = useState<'grid' | 'map'>('grid');
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<StoreCategory | 'all'>('all');
  const [activeCity, setActiveCity] = useState<string | null>(null);
  const [selectedStore, setSelectedStore] = useState<Store | null>(null);
  const [activeCountry, setActiveCountry] = useState<'all' | 'USA' | 'Canada'>('all');

  const filtered = useMemo(() => {
    return STORES.filter(s => {
      if (activeCategory !== 'all' && s.category !== activeCategory) return false;
      if (activeCity && s.city !== activeCity) return false;
      if (activeCountry !== 'all' && s.country !== activeCountry) return false;
      if (search) {
        const q = search.toLowerCase();
        return (
          s.name.toLowerCase().includes(q) ||
          s.city.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.specialty.some(sp => sp.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [activeCategory, activeCity, activeCountry, search]);

  const stats = useMemo(() => ({
    total: STORES.length,
    cities: new Set(STORES.map(s => s.city)).size,
    avgRating: (STORES.reduce((a, b) => a + b.rating, 0) / STORES.length).toFixed(1),
    topRated: [...STORES].sort((a, b) => b.rating - a.rating)[0],
  }), []);

  const handleCityClick = (city: string | null) => {
    setActiveCity(city);
    if (city) setView('grid');
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      <div className="grid-bg" style={{ position: 'fixed', inset: 0, zIndex: 0 }} />
      <StoreModal store={selectedStore} onClose={() => setSelectedStore(null)} />

      {/* Ticker */}
      <div style={{
        background: 'rgba(0,229,255,0.08)',
        borderBottom: '1px solid rgba(0,229,255,0.15)',
        padding: '8px 0',
        position: 'relative', zIndex: 10,
        overflow: 'hidden',
      }}>
        <div className="ticker-wrap">
          <div className="ticker-inner">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} style={{
                padding: '0 32px', fontSize: 12,
                color: 'var(--accent-cyan)', fontWeight: 600,
                letterSpacing: '0.05em', opacity: 0.8,
              }}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Hero */}
      <header style={{ padding: '48px 40px 32px', maxWidth: 1400, margin: '0 auto', position: 'relative', zIndex: 5 }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ marginBottom: 16 }}>
            <span style={{
              fontSize: 12, fontWeight: 700, letterSpacing: '0.2em',
              textTransform: 'uppercase', color: 'var(--accent-cyan)',
              border: '1px solid rgba(0,229,255,0.3)',
              padding: '4px 16px', borderRadius: 20,
            }}>🌎 North America Sports Explorer</span>
          </div>
          <h1 style={{
            fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 900,
            lineHeight: 1.05, letterSpacing: '-0.03em', marginBottom: 16,
          }}>
            <span className="shimmer-text">Discover Sports Shops</span>
            <br />
            <span style={{ color: 'rgba(255,255,255,0.9)' }}>Across North America</span>
          </h1>
          <p style={{ fontSize: 18, color: 'var(--text-muted)', maxWidth: 560, margin: '0 auto' }}>
            Interactive explorer for bike rentals, ski shops, golf shops, and racquet sports stores coast to coast.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, maxWidth: 700, margin: '0 auto' }}>
          {[
            { label: 'Total Stores', value: stats.total, icon: <Grid3X3 size={18} />, color: 'var(--accent-cyan)' },
            { label: 'Cities', value: stats.cities, icon: <Map size={18} />, color: 'var(--accent-green)' },
            { label: 'Avg Rating', value: stats.avgRating, icon: <Star size={18} />, color: 'var(--accent-amber)' },
            { label: 'Countries', value: 2, icon: <Globe size={18} />, color: 'var(--accent-purple)' },
          ].map((stat, i) => (
            <div key={i} style={{
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 14, padding: '16px', textAlign: 'center',
            }}>
              <div style={{ color: stat.color, marginBottom: 6, display: 'flex', justifyContent: 'center' }}>{stat.icon}</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#fff' }}>{stat.value}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </header>

      {/* Controls */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 20,
        background: 'rgba(10,10,15,0.92)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '14px 40px',
      }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1 1 200px', minWidth: 180 }}>
            <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input type="search" placeholder="Search stores, cities..." value={search}
              onChange={e => setSearch(e.target.value)} style={{ width: '100%', paddingLeft: 34 }} />
          </div>
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            <button className={`btn-ghost ${activeCategory === 'all' ? 'active' : ''}`} onClick={() => setActiveCategory('all')}>All</button>
            {Object.entries(CATEGORIES).map(([key, cat]) => (
              <button key={key}
                className={`btn-ghost ${activeCategory === key ? 'active' : ''}`}
                onClick={() => setActiveCategory(key as StoreCategory)}
                style={activeCategory === key ? { borderColor: cat.color, color: cat.color } : {}}>
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 5 }}>
            {(['all', 'USA', 'Canada'] as const).map(c => (
              <button key={c} className={`btn-ghost ${activeCountry === c ? 'active' : ''}`} onClick={() => setActiveCountry(c)}>
                {c === 'all' ? '🌎' : c === 'USA' ? '🇺🇸' : '🇨🇦'} {c === 'all' ? 'All' : c}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 5, marginLeft: 'auto' }}>
            <button className={`btn-ghost ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')}><Grid3X3 size={15} /></button>
            <button className={`btn-ghost ${view === 'map' ? 'active' : ''}`} onClick={() => setView('map')}><Map size={15} /></button>
          </div>
        </div>
      </div>

      {(activeCity || search || activeCategory !== 'all') && (
        <div style={{ maxWidth: 1400, margin: '16px auto 0', padding: '0 40px', display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Active:</span>
          {activeCity && (
            <span onClick={() => setActiveCity(null)} style={{
              fontSize: 12, padding: '3px 10px', cursor: 'pointer',
              background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.3)',
              borderRadius: 20, color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', gap: 5,
            }}>📍 {activeCity} <X size={11} /></span>
          )}
          {search && (
            <span onClick={() => setSearch('')} style={{
              fontSize: 12, padding: '3px 10px', cursor: 'pointer',
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: 20, color: '#fff', display: 'flex', alignItems: 'center', gap: 5,
            }}>🔍 "{search}" <X size={11} /></span>
          )}
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
        </div>
      )}

      <main style={{ maxWidth: 1400, margin: '0 auto', padding: '24px 40px 80px' }}>
        {view === 'map' ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 24 }}>
            <LeafletMap stores={filtered} onSelectStore={setSelectedStore} activeCategory={activeCategory} />
            <div>
              <h2 style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent-cyan)', marginBottom: 14 }}>
                {activeCity ? `${activeCity} Stores` : 'Click a city on the map'}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxHeight: 520, overflowY: 'auto' }}>
                {(activeCity ? filtered.filter(s => s.city === activeCity) : filtered.slice(0, 8)).map(store => (
                  <StoreCard key={store.id} store={store} onClick={() => setSelectedStore(store)} />
                ))}
                {!activeCity && (
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', textAlign: 'center', padding: '20px 0' }}>
                    Click any city dot on the map to filter stores
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <>
            {!search && !activeCity && activeCategory === 'all' && activeCountry === 'all' && (
              <div style={{ marginBottom: 32 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                  <Zap size={16} color="var(--accent-amber)" />
                  <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-amber)' }}>Top Rated</span>
                </div>
                <div onClick={() => setSelectedStore(stats.topRated)} style={{
                  background: 'linear-gradient(135deg, rgba(0,229,255,0.06) 0%, rgba(57,255,20,0.04) 100%)',
                  border: '1px solid rgba(0,229,255,0.2)', borderRadius: 20,
                  padding: '28px 32px', cursor: 'pointer',
                  display: 'grid', gridTemplateColumns: '1fr auto', gap: 24, alignItems: 'center',
                }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <span style={{ fontSize: 32 }}>{CATEGORIES[stats.topRated.category].icon}</span>
                      <div>
                        <div style={{ fontSize: 11, color: 'var(--accent-cyan)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 3 }}>
                          {CATEGORIES[stats.topRated.category].icon} {CATEGORIES[stats.topRated.category].label}
                        </div>
                        <h2 style={{ fontSize: 24, fontWeight: 900, color: '#fff' }}>{stats.topRated.name}</h2>
                      </div>
                    </div>
                    <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', maxWidth: 600, lineHeight: 1.6 }}>{stats.topRated.description}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 52, fontWeight: 900, color: 'var(--accent-amber)', lineHeight: 1 }}>{stats.topRated.rating}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>⭐ {stats.topRated.reviews.toLocaleString()} reviews</div>
                    <div style={{ marginTop: 6, fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>📍 {stats.topRated.city}, {stats.topRated.state}</div>
                  </div>
                </div>
              </div>
            )}

            {activeCategory === 'all' && !search && !activeCity && activeCountry === 'all' ? (
              Object.entries(CATEGORIES).map(([catKey, cat]) => {
                const catStores = STORES.filter(s => s.category === catKey);
                return (
                  <div key={catKey} style={{ marginBottom: 48 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                      <span style={{ fontSize: 22 }}>{cat.icon}</span>
                      <h2 style={{ fontSize: 18, fontWeight: 800, color: '#fff' }}>{cat.label}</h2>
                      <div style={{ height: 1, flex: 1, background: `linear-gradient(90deg, ${cat.color}40, transparent)` }} />
                      <span style={{ fontSize: 12, color: cat.color, fontWeight: 700 }}>{catStores.length} stores</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14 }}>
                      {catStores.map(store => (
                        <StoreCard key={store.id} store={store} onClick={() => setSelectedStore(store)} />
                      ))}
                    </div>
                  </div>
                );
              })
            ) : (
              <div>
                <div style={{ marginBottom: 18, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <TrendingUp size={15} color="var(--accent-cyan)" />
                  <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>
                    <strong style={{ color: '#fff' }}>{filtered.length}</strong> stores found
                  </span>
                </div>
                {filtered.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text-muted)' }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>No stores found</div>
                    <div>Try different search terms or filters</div>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14 }}>
                    {filtered.map(store => (
                      <StoreCard key={store.id} store={store} onClick={() => setSelectedStore(store)} />
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>

      <footer style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '24px 40px', textAlign: 'center',
        color: 'var(--text-muted)', fontSize: 13, position: 'relative', zIndex: 5,
      }}>
        <p>🌎 North America Sports Explorer — {STORES.length} shops across {new Set(STORES.map(s => s.city)).size} cities</p>
        <p style={{ marginTop: 6, opacity: 0.5, fontSize: 11 }}>Data sourced from store websites, Yelp, and industry directories</p>
      </footer>
    </div>
  );
}
