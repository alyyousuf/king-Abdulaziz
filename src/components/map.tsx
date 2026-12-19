'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Compass, MapPin, Minus, Plus, RotateCcw, Route } from 'lucide-react';
import { places, placeKeys, type PlaceKey } from '@/data/atlas';
import { asset, pagePath } from '@/lib/assets';
import { atPlace, eventById } from '@/data/history';
import { trails } from '@/data/learning';
import { usePortal } from './provider';
import { Arrow, Masthead, Save } from './ui';

// Equirectangular projection used by the local Natural Earth SVG.
const point = (k: PlaceKey) => ({ x: (places[k].lng - 29) / 29, y: (34 - places[k].lat) / 20 });
const initial = { x: 0, y: 0, z: 1 };
const limit = (x: number, z: number) => Math.max(1 - z, Math.min(0, x));
function centerOn(key: PlaceKey, z: number) {
  const p = point(key);
  return { x: limit(0.5 - p.x * z, z), y: limit(0.5 - p.y * z, z), z };
}
const priorities: PlaceKey[] = [
  'riyadh',
  'makkah',
  'madinah',
  'hail',
  'kuwait',
  'ahsa',
  'abha',
  'jazan',
  'buraydah',
  'dhahran',
  'cairo',
  'basra',
];
const order = [...new Set([...priorities, ...placeKeys])];
export default function MapPage({ place, trailId }: { place?: PlaceKey; trailId?: string }) {
  const { t, txt } = usePortal();
  const [route, setRoute] = useState(trailId ?? '');
  const trail = trails.find((x) => x.id === route);
  const stops = trail?.stops.map((id) => eventById[id]!) ?? [];
  const [selected, select] = useState<PlaceKey | null>(place ?? null);
  const [view, move] = useState(place ? centerOn(place, 2.4) : initial);
  const [width, resize] = useState(800);
  const frame = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const watcher = new ResizeObserver((entries) => resize(entries[0].contentRect.width));
    watcher.observe(el);
    return () => watcher.disconnect();
  }, []);
  function scale(change: number) {
    move((old) => {
      const z = Math.min(48, Math.max(1, old.z * change));
      return { x: limit(0.5 - ((0.5 - old.x) / old.z) * z, z), y: limit(0.5 - ((0.5 - old.y) / old.z) * z, z), z };
    });
  }
  function start(e: PointerEvent<HTMLDivElement>) {
    if (view.z === 1 || (e.target as Element).closest('button,a,select')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, left: view.x, top: view.y };
  }
  function pan(e: PointerEvent<HTMLDivElement>) {
    const from = drag.current;
    if (!from || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const { clientWidth: w, clientHeight: h } = e.currentTarget;
    move({
      ...view,
      x: limit(from.left + (e.clientX - from.x) / w, view.z),
      y: limit(from.top + (e.clientY - from.y) / h, view.z),
    });
  }
  function choose(key: PlaceKey | null, zoom = false) {
    select(key);
    if (!route) window.history.replaceState(null, '', key ? pagePath(`/map/${key}`) : pagePath('/map'));
    if (!key) {
      move(initial);
      return;
    }
    if (zoom) move(centerOn(key, Math.min(48, Math.max(2.4, view.z * 2.1))));
    else if (view.z > 1) move(centerOn(key, view.z));
  }
  function loadRoute(value: string) {
    setRoute(value);
    select(null);
    move(initial);
    window.history.replaceState(null, '', value ? pagePath(`/map/route/${value}`) : pagePath('/map'));
  }
  const keys: PlaceKey[] = trail ? [...new Set(stops.map((e) => e.place))] : order;
  const groups: PlaceKey[][] = [];
  const candidates = selected ? [selected, ...keys.filter((k) => k !== selected)] : keys;
  for (const key of candidates) {
    const p = point(key);
    const group = groups.find((g) => {
      const q = point(g[0]);
      return Math.hypot(p.x - q.x, (p.y - q.y) * 0.76) * view.z * width < (width < 510 ? 24 : 32);
    });
    if (!group) groups.push([key]);
    else group.push(key);
  }
  // Place labels in screen pixels, keeping the geometry anchored to its coordinates.
  const pins = groups
    .map((group) => {
      const key = group[0],
        p = point(key);
      return {
        key,
        group,
        p,
        x: (view.x + p.x * view.z) * width,
        y: ((view.y + p.y * view.z) * width * 880) / 1160,
      };
    })
    .filter((a) => a.x >= -12 && a.x < width + 12 && a.y >= -12 && a.y < width * 0.759 + 12);
  const occupied = pins.map((pin) => ({ x: pin.x, y: pin.y, rx: 15, ry: 15 }));
  const labels = new Map<PlaceKey, string>();
  for (const pin of pins) {
    const { x, y, key } = pin;
    if (selected !== key && !trail && !priorities.includes(key) && view.z <= 2) continue;
    const rx = Math.max(19, txt(places[key].name).length * (width < 560 ? 3.5 : 4.45) + 7);
    for (const [side, dx, dy] of [
      ['south', 0, 29],
      ['north', 0, -29],
      ['west', -rx - 17, 0],
      ['east', rx + 17, 0],
    ] as const) {
      const cx = x + dx,
        cy = y + dy;
      if (
        cx - rx < 2 ||
        cy < 13 ||
        cx + rx > width - 2 ||
        cy > width * 0.759 - 13 ||
        (cx + rx > width - 60 && cy < 158)
      )
        continue;
      if (occupied.some((o) => Math.abs(o.x - cx) < rx + o.rx && Math.abs(o.y - cy) < 12 + o.ry)) continue;
      labels.set(key, side);
      occupied.push({ x: cx, y: cy, rx, ry: 12 });
      break;
    }
  }
  const line = stops
    .map((s) => {
      const p = point(s.place);
      return `${p.x * 1160},${p.y * 880}`;
    })
    .join(' ');
  const name = (k: PlaceKey) => txt(places[k].name);
  return (
    <>
      <Masthead
        title={t('الخريطة التاريخية', 'Historical map')}
        art="cartography"
        description={t(
          'اختر موقعاً لاستكشاف أحداثه، أو اتبع أحد المسارات القصصية على الخريطة.',
          'Select a place to explore its events, or trace a story trail on the map.',
        )}
      />
      <div className="wrap body-section atlas-page">
        <div className="map-filters">
          <label>
            <Route size={20} />
            <select
              value={route}
              onChange={(e) => loadRoute(e.target.value)}
              aria-label={t('اختيار مسار', 'Choose a trail')}
            >
              <option value="">
                {t('كل المواقع', 'All locations')} ({placeKeys.length})
              </option>
              {trails.map((s) => (
                <option key={s.id} value={s.id}>
                  {txt(s.title)}
                </option>
              ))}
            </select>
          </label>
          <label>
            <MapPin size={20} />
            <select
              value={selected ?? ''}
              aria-label={t('اختيار المكان', 'Choose a place')}
              onChange={(e) => choose((e.target.value as PlaceKey) || null)}
            >
              <option value="">{t('اختر موقعاً على الخريطة', 'Select a place')}</option>
              {keys.map((key) => (
                <option key={key} value={key}>
                  {name(key)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <section className="atlas-layout">
          <div>
            <div
              ref={frame}
              className={`map-window ${view.z > 1 ? 'can-pan' : ''}`}
              dir="ltr"
              onPointerDown={start}
              onPointerMove={pan}
              onPointerUp={() => (drag.current = null)}
              onPointerCancel={() => (drag.current = null)}
              role="group"
              aria-label={t('مواقع الأحداث', 'Event locations')}
            >
              <div
                className="map-canvas"
                style={{
                  width: view.z * 100 + '%',
                  height: view.z * 100 + '%',
                  left: view.x * 100 + '%',
                  top: view.y * 100 + '%',
                }}
              >
                <Image
                  unoptimized
                  width={1160}
                  height={880}
                  draggable="false"
                  src={asset('/assets/images/arabia.svg')}
                  alt=""
                />
                <span className="map-label saudi-label">{t('المملكة العربية السعودية', 'SAUDI ARABIA')}</span>
                <span className="map-label red-label">{t('البحر الأحمر', 'Red Sea')}</span>
                <span className="map-label gulf-label">{t('الخليج العربي', 'Arabian Gulf')}</span>
                {trail && (
                  <svg viewBox="0 0 1160 880" className="route-line">
                    <polyline
                      points={line}
                      vectorEffect="non-scaling-stroke"
                      fill="none"
                      stroke="#82532f"
                      strokeDasharray="5 5"
                      strokeWidth="2.5"
                    />
                  </svg>
                )}
                {pins.map(({ key, p, group: g }) => {
                  const active = selected === key;
                  const cluster = g.length > 1;
                  const label = g.map(name).join(t('، ', ', '));
                  const slot = labels.get(key) ?? (active ? 'south' : undefined);
                  return (
                    <button
                      key={key}
                      aria-label={label}
                      aria-pressed={active}
                      title={label}
                      className={'map-dot ' + (active ? 'chosen ' : '') + (cluster ? 'cluster' : '')}
                      style={{ left: p.x * 100 + '%', top: p.y * 100 + '%' }}
                      onClick={() => choose(key, cluster)}
                    >
                      <span>{cluster ? g.length : ''}</span>
                      {slot && <b data-side={slot}>{name(key)}</b>}
                    </button>
                  );
                })}
              </div>
              <div className="map-controls">
                <button
                  type="button"
                  aria-label={t('تكبير الخريطة', 'Zoom in')}
                  disabled={view.z >= 48}
                  onClick={() => scale(1.65)}
                >
                  <Plus size={20} />
                </button>
                <button
                  type="button"
                  aria-label={t('تصغير الخريطة', 'Zoom out')}
                  disabled={view.z === 1}
                  onClick={() => scale(1 / 1.65)}
                >
                  <Minus size={20} />
                </button>
                <button type="button" aria-label={t('إعادة ضبط الخريطة', 'Reset map')} onClick={() => choose(null)}>
                  <RotateCcw size={18} />
                </button>
              </div>
              <span className="compass" aria-hidden>
                <b>N</b>
                <Compass size={34} />
              </span>
            </div>
            <div className="map-key">
              <span>
                <b />
                {t('موقع', 'Location')}
              </span>
              <span>
                <i>2</i>
                {t('مواقع متقاربة، انقر للتكبير', 'Nearby locations, click to zoom')}
              </span>
              <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">
                Natural Earth
              </a>
            </div>
            <p className="map-note">
              {t(
                'العلامات تقريبية والحدود حديثة للاستدلال فقط. تصل الخطوط بين محطات القصة ولا تمثل طرق السفر الفعلية.',
                'Markers are approximate. Present-day borders are for orientation only. Lines connect story stops, not actual travel routes.',
              )}
            </p>
          </div>
          <aside className="place-info">
            {selected ? (
              <>
                <div className="place-top">
                  <div>
                    <small>{t('الموقع المحدد', 'Selected place')}</small>
                    <h2>{name(selected)}</h2>
                  </div>
                  <Save href={`/map/${selected}`} compact />
                </div>
                <button type="button" className="text-link" onClick={() => choose(null)}>
                  {trail ? t('محطات المسار', 'Trail stops') : t('جميع المواقع', 'All locations')}
                  <Arrow size={16} />
                </button>
                <div className="place-list" key={selected}>
                  {atPlace(selected).map((e) => (
                    <Link key={e.id} href={'/event/' + e.id}>
                      <b>{e.year}</b>
                      <strong>{txt(e.title)}</strong>
                      <Arrow size={16} />
                    </Link>
                  ))}
                </div>
              </>
            ) : trail ? (
              <>
                <h2>{txt(trail.title)}</h2>
                <Link className="text-link" href={'/stories/' + trail.id}>
                  {t('اقرأ القصة', 'Read story')}
                  <Arrow size={16} />
                </Link>
                <div className="place-list">
                  {stops.map((e) => (
                    <button key={e.id} onClick={() => choose(e.place)}>
                      <b>{e.year}</b>
                      <span>
                        <strong>{txt(e.title)}</strong>
                        <small>{name(e.place)}</small>
                      </span>
                      <MapPin size={16} />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="place-top">
                  <h2>{t('دليل المواقع', 'Place index')}</h2>
                  <span>{keys.length}</span>
                </div>
                <div className="place-list">
                  {keys.map((key) => (
                    <button key={key} onClick={() => choose(key)}>
                      <MapPin size={17} />
                      <strong>{name(key)}</strong>
                      <span className="place-count">
                        {t('الأحداث: ', 'Events: ')}
                        {atPlace(key).length}
                      </span>
                      <Arrow size={15} />
                    </button>
                  ))}
                </div>
              </>
            )}
          </aside>
        </section>
      </div>
    </>
  );
}
