import { useMemo } from 'react'
import { Marker, Tooltip } from 'react-leaflet'
import L from 'leaflet'

function getRingColor(lastInteraction) {
  if (!lastInteraction) return '#ef4444' // red - no data
  const days = (Date.now() - new Date(lastInteraction).getTime()) / (1000 * 60 * 60 * 24)
  if (days < 10) return '#22c55e'  // green
  if (days < 25) return '#eab308'  // yellow
  return '#ef4444'                  // red
}

export default function ClientMarker({ client, onClick }) {
  const ringColor = getRingColor(client.last_interaction)
  const photoUrl = client.photo_url
  const initial = client.full_name?.charAt(0) || '?'

  const icon = useMemo(() => {
    const html = photoUrl
      ? `<div class="client-marker" style="border-color:${ringColor}">
           <img src="${photoUrl}" alt="" class="client-marker-img" />
         </div>`
      : `<div class="client-marker" style="border-color:${ringColor}">
           <div class="client-marker-initial">${initial}</div>
         </div>`

    return L.divIcon({
      html,
      className: 'client-marker-wrapper',
      iconSize: [48, 48],
      iconAnchor: [24, 24],
    })
  }, [photoUrl, ringColor, initial])

  return (
    <Marker
      position={[client.lat, client.lng]}
      icon={icon}
      eventHandlers={{ click: () => onClick(client) }}
    >
      <Tooltip direction="top" offset={[0, -28]}>
        <span className="font-semibold">{client.full_name}</span>
      </Tooltip>
    </Marker>
  )
}
