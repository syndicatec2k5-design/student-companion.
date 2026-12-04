import { useEffect, useRef, useState } from 'react'
import type * as Leaflet from 'leaflet'
import 'leaflet/dist/leaflet.css'

import { cn } from '@/lib/utils'

export type MapMarker = {
  id: string
  lat: number
  lng: number
  title: string
  icon: string
  color: string
}

type Props = {
  center: { lat: number; lng: number; label?: string }
  zoom?: number
  markers?: MapMarker[]
  activeId?: string | null
  onSelect?: (id: string) => void
  className?: string
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

function pin(L: typeof Leaflet, icon: string, color: string, active = false) {
  return L.divIcon({
    className: '',
    html: `<div class="sc-pin${active ? ' sc-pin--active' : ''}" style="background:${color}"><span>${icon}</span></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 34],
    tooltipAnchor: [0, -30],
  })
}

/**
 * OpenStreetMap map rendered with Leaflet. Leaflet touches `window`, so it is
 * loaded only in the browser; the server renders a sized placeholder.
 */
export function OsmMap({ center, zoom = 16, markers = [], activeId, onSelect, className }: Props) {
  const el = useRef<HTMLDivElement>(null)
  const mapRef = useRef<Leaflet.Map | null>(null)
  const layerRef = useRef<Leaflet.LayerGroup | null>(null)
  const LRef = useRef<typeof Leaflet | null>(null)
  const onSelectRef = useRef(onSelect)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    onSelectRef.current = onSelect
  }, [onSelect])

  useEffect(() => {
    let cancelled = false
    void import('leaflet').then((mod) => {
      if (cancelled || !el.current) return
      const L = ((mod as unknown as { default?: typeof Leaflet }).default ?? mod) as typeof Leaflet
      LRef.current = L
      const map = L.map(el.current, { scrollWheelZoom: false, zoomControl: true }).setView(
        [center.lat, center.lng],
        zoom,
      )
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
      }).addTo(map)
      layerRef.current = L.layerGroup().addTo(map)
      mapRef.current = map
      setReady(true)
    })
    return () => {
      cancelled = true
      mapRef.current?.remove()
      mapRef.current = null
    }
    // Map is created once; centre/zoom changes are handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (ready) mapRef.current?.setView([center.lat, center.lng], zoom)
  }, [ready, center.lat, center.lng, zoom])

  useEffect(() => {
    const L = LRef.current
    const layer = layerRef.current
    if (!ready || !L || !layer) return
    layer.clearLayers()
    L.marker([center.lat, center.lng], {
      icon: pin(L, '★', 'var(--ink)'),
      zIndexOffset: 500,
      title: center.label ?? 'Campus',
    })
      .bindTooltip(escapeHtml(center.label ?? 'Campus'))
      .addTo(layer)
    for (const m of markers) {
      const active = m.id === activeId
      L.marker([m.lat, m.lng], {
        icon: pin(L, m.icon, m.color, active),
        title: m.title,
        zIndexOffset: active ? 1000 : 0,
        keyboard: true,
      })
        .bindTooltip(escapeHtml(m.title))
        .on('click', () => onSelectRef.current?.(m.id))
        .addTo(layer)
    }
  }, [ready, markers, activeId, center.lat, center.lng, center.label])

  useEffect(() => {
    if (!ready || !activeId) return
    const m = markers.find((x) => x.id === activeId)
    if (m) mapRef.current?.panTo([m.lat, m.lng], { animate: true })
  }, [ready, activeId, markers])

  return (
    <div className={cn('relative z-0 overflow-hidden rounded-xl border bg-muted', className)}>
      <div ref={el} className="absolute inset-0" aria-label="Map" role="region" />
      {!ready && (
        <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">
          Loading map…
        </div>
      )}
    </div>
  )
}
