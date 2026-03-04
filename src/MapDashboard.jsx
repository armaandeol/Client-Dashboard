import { useState } from 'react'
import { MapContainer, TileLayer } from 'react-leaflet'
import ClientMarker from './ClientMarker'
import ClientCard from './ClientCard'

export default function MapDashboard({ clients }) {
  const [selectedClient, setSelectedClient] = useState(null)

  const mappableClients = clients.filter(c => c.lat != null && c.lng != null)

  return (
    <div className="relative w-full h-screen">
      <MapContainer
        center={[20, 0]}
        zoom={2}
        minZoom={2}
        maxZoom={18}
        className="w-full h-full"
        worldCopyJump={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {mappableClients.map(client => (
          <ClientMarker
            key={client.id}
            client={client}
            onClick={setSelectedClient}
          />
        ))}
      </MapContainer>

      {/* Overlay stats bar */}
      <div className="absolute top-4 left-4 z-[1000] flex gap-2">
        <div className="bg-black/70 backdrop-blur text-white px-3 py-1.5 rounded-lg text-sm">
          {clients.length} clients
        </div>
        <div className="bg-black/70 backdrop-blur text-white px-3 py-1.5 rounded-lg text-sm">
          {mappableClients.length} on map
        </div>
        {clients.length !== mappableClients.length && (
          <div className="bg-black/70 backdrop-blur text-yellow-400 px-3 py-1.5 rounded-lg text-sm">
            {clients.length - mappableClients.length} no location
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="absolute bottom-8 left-4 z-[1000] bg-black/70 backdrop-blur text-white px-4 py-3 rounded-lg text-xs space-y-1.5">
        <div className="font-semibold text-white/80 mb-1">Last interaction</div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-500 inline-block"></span>
          &lt; 10 days
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block"></span>
          &lt; 25 days
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500 inline-block"></span>
          25+ days
        </div>
      </div>

      {selectedClient && (
        <ClientCard client={selectedClient} onClose={() => setSelectedClient(null)} />
      )}
    </div>
  )
}
