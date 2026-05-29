'use client';
import { useEffect, useRef, useState } from 'react';
import { Store, CATEGORIES, StoreCategory } from '../data/stores';

interface Props {
  stores: Store[];
  onSelectStore: (store: Store) => void;
  activeCategory: StoreCategory | 'all';
}

export default function LeafletMap({ stores, onSelectStore, activeCategory }: Props) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersLayerRef = useRef<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize map once
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;
    let isMounted = true;

    const init = async () => {
      const L = (await import('leaflet')).default;
      await import('leaflet/dist/leaflet.css');
      if (!isMounted || !mapRef.current) return;

      const map = L.map(mapRef.current, {
        center: [44, -97],
        zoom: 4,
        zoomControl: true,
        attributionControl: true,
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;
      markersLayerRef.current = L.layerGroup().addTo(map);
      setIsLoaded(true);
    };

    init();
    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        setIsLoaded(false);
      }
    };
  }, []);

  // Update markers when stores or filters change
  useEffect(() => {
    if (!isLoaded) return;
    const addMarkers = async () => {
      const L = (await import('leaflet')).default;
      markersLayerRef.current?.clearLayers();

      stores.forEach(store => {
        const cat = CATEGORIES[store.category];
        const color = cat.markerColor;
        const svgPin = `<svg xmlns="http://www.w3.org/2000/svg" width="26" height="34" viewBox="0 0 26 34">
          <path d="M13 0C5.82 0 0 5.82 0 13c0 9.11 13 21 13 21S26 22.11 26 13C26 5.82 20.18 0 13 0z" fill="${color}" opacity="0.95"/>
          <circle cx="13" cy="12" r="5" fill="rgba(255,255,255,0.9)"/>
        </svg>`;

        const icon = L.divIcon({
          html: svgPin,
          className: '',
          iconSize: [26, 34],
          iconAnchor: [13, 34],
          popupAnchor: [0, -36],
        });

        const marker = L.marker([store.lat, store.lng], { icon });
        const sizeLabel = store.size === 'chain' ? '⛓️ Chain' : store.size === 'large' ? '🏬 Large' : store.size === 'medium' ? '🏪 Medium' : '🏠 Small';

        const popup = `<div style="font-family:sans-serif;width:260px;background:#13131f;border-radius:10px;overflow:hidden;border:1px solid ${color}50;">
          <div style="height:3px;background:${color};"></div>
          <div style="padding:12px;">
            <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:${color};margin-bottom:4px;">${cat.icon} ${cat.label}</div>
            <div style="font-size:14px;font-weight:700;color:#fff;margin-bottom:2px;">${store.name}</div>
            <div style="font-size:11px;color:rgba(255,255,255,0.55);margin-bottom:8px;">${store.city}, ${store.state} · ${sizeLabel}</div>
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px;">
              <span style="color:${color};font-size:12px;">★ ${store.rating}</span>
              <span style="color:rgba(255,255,255,0.4);font-size:11px;">(${store.reviews.toLocaleString()} reviews)</span>
            </div>
            ${store.email ? `<div style="font-size:11px;color:rgba(255,255,255,0.5);margin-bottom:10px;">✉️ <a href="mailto:${store.email}" style="color:${color};text-decoration:none;">${store.email}</a></div>` : ''}
            ${store.software && store.software.length ? `<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:4px;">${store.software.slice(0,2).map(sw => `<span style="font-size:10px;padding:2px 7px;background:${color}18;border:1px solid ${color}35;border-radius:5px;color:${color};font-weight:700;">${sw}</span>`).join('')}</div>` : ''}
            <button onclick="window.__selectStore('${store.id}')" style="width:100%;padding:7px;background:${color}20;border:1px solid ${color}50;color:${color};border-radius:6px;cursor:pointer;font-size:12px;font-weight:600;">View Full Details →</button>
          </div>
        </div>`;

        marker.bindPopup(popup, { maxWidth: 280, className: 'sports-popup' });
        markersLayerRef.current?.addLayer(marker);
      });
    };
    addMarkers();
  }, [isLoaded, stores]);

  // Bridge popup button → React state
  useEffect(() => {
    (window as any).__selectStore = (id: string) => {
      const s = stores.find(x => x.id === id);
      if (s) { mapInstanceRef.current?.closePopup(); onSelectStore(s); }
    };
    return () => { delete (window as any).__selectStore; };
  }, [stores, onSelectStore]);

  return (
    <div style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)' }}>
      <div ref={mapRef} style={{ width: '100%', height: '580px' }} />
      {!isLoaded && (
        <div style={{ position: 'absolute', inset: 0, background: '#0d0d1a', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
          <div style={{ fontSize: 36 }}>🗺️</div>
          <div style={{ color: '#00e5ff', fontSize: 14, fontWeight: 600 }}>Loading interactive map…</div>
          <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>Placing {stores.length} store markers</div>
        </div>
      )}
      <style>{`
        .sports-popup .leaflet-popup-content-wrapper { background: transparent!important; border:none!important; box-shadow:0 20px 60px rgba(0,0,0,.8)!important; padding:0!important; border-radius:10px!important; }
        .sports-popup .leaflet-popup-content { margin:0!important; }
        .sports-popup .leaflet-popup-tip-container { display:none; }
        .leaflet-container { background:#0d0d1a!important; }
        .leaflet-control-zoom a { background:#12121a!important; border-color:rgba(255,255,255,.12)!important; color:rgba(255,255,255,.7)!important; }
        .leaflet-control-zoom a:hover { background:#1a1a26!important; color:#fff!important; }
        .leaflet-control-attribution { background:rgba(0,0,0,.5)!important; color:rgba(255,255,255,.3)!important; font-size:9px!important; }
        .leaflet-control-attribution a { color:rgba(255,255,255,.4)!important; }
      `}</style>
    </div>
  );
}
