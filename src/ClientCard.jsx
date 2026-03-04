function getRingColor(lastInteraction) {
  if (!lastInteraction) return '#ef4444'
  const days = (Date.now() - new Date(lastInteraction).getTime()) / (1000 * 60 * 60 * 24)
  if (days < 10) return '#22c55e'
  if (days < 25) return '#eab308'
  return '#ef4444'
}

function getRingLabel(lastInteraction) {
  if (!lastInteraction) return 'No data'
  const days = Math.floor((Date.now() - new Date(lastInteraction).getTime()) / (1000 * 60 * 60 * 24))
  if (days < 10) return `${days}d ago`
  if (days < 25) return `${days}d ago`
  return `${days}d ago`
}

export default function ClientCard({ client, onClose }) {
  if (!client) return null

  const ringColor = getRingColor(client.last_interaction)

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative w-[360px] rounded-2xl overflow-hidden shadow-2xl"
        onClick={e => e.stopPropagation()}
        style={{
          background: 'linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        }}
      >
        {/* Decorative top accent */}
        <div
          className="h-2 w-full"
          style={{ background: `linear-gradient(90deg, ${ringColor}, ${ringColor}88, ${ringColor})` }}
        />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white text-xl leading-none cursor-pointer"
        >
          x
        </button>

        {/* Card content */}
        <div className="px-6 pt-6 pb-8">
          {/* Avatar section */}
          <div className="flex flex-col items-center mb-6">
            <div
              className="rounded-full p-1 mb-3"
              style={{ border: `3px solid ${ringColor}`, boxShadow: `0 0 20px ${ringColor}44` }}
            >
              {client.photo_url ? (
                <img
                  src={client.photo_url}
                  alt={client.full_name}
                  className="w-24 h-24 rounded-full object-cover"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-white/10 flex items-center justify-center text-white text-3xl font-bold">
                  {client.full_name?.charAt(0) || '?'}
                </div>
              )}
            </div>
            <h2 className="text-xl font-bold text-white text-center">{client.full_name}</h2>
            {client.title && (
              <p className="text-sm text-blue-300 mt-1">{client.title}</p>
            )}
            {client.company && (
              <p className="text-sm text-white/50 mt-0.5">{client.company}</p>
            )}
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2 mb-5">
            <div className="bg-white/5 rounded-lg p-2 text-center">
              <div className="text-xs text-white/40 uppercase tracking-wider">Status</div>
              <div className={`text-sm font-semibold mt-1 ${client.active ? 'text-green-400' : 'text-red-400'}`}>
                {client.active ? 'Active' : 'Inactive'}
              </div>
            </div>
            <div className="bg-white/5 rounded-lg p-2 text-center">
              <div className="text-xs text-white/40 uppercase tracking-wider">Priority</div>
              <div className={`text-sm font-semibold mt-1 ${
                client.priority === 'High' ? 'text-red-400' :
                client.priority === 'Medium' ? 'text-yellow-400' : 'text-white/70'
              }`}>
                {client.priority || 'N/A'}
              </div>
            </div>
            <div className="bg-white/5 rounded-lg p-2 text-center">
              <div className="text-xs text-white/40 uppercase tracking-wider">Contact</div>
              <div className="text-sm font-semibold mt-1" style={{ color: ringColor }}>
                {getRingLabel(client.last_interaction)}
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-3 text-sm">
            {client.email && (
              <div className="flex items-center gap-3 text-white/80">
                <span className="text-white/30 w-5 text-center">@</span>
                <a href={`mailto:${client.email}`} className="hover:text-blue-300 truncate">
                  {client.email}
                </a>
              </div>
            )}
            {client.phone && (
              <div className="flex items-center gap-3 text-white/80">
                <span className="text-white/30 w-5 text-center">#</span>
                <span>{client.phone}</span>
              </div>
            )}
            {(client.city || client.country) && (
              <div className="flex items-center gap-3 text-white/80">
                <span className="text-white/30 w-5 text-center">~</span>
                <span>{[client.city, client.country].filter(Boolean).join(', ')}</span>
              </div>
            )}
            {client.category && (
              <div className="flex items-center gap-3 text-white/80">
                <span className="text-white/30 w-5 text-center">*</span>
                <span className="px-2 py-0.5 bg-blue-500/20 text-blue-300 rounded text-xs">
                  {client.category}
                </span>
              </div>
            )}
          </div>

          {/* Tags */}
          {client.tags && (
            <div className="mt-4 pt-4 border-t border-white/10">
              <div className="flex gap-1.5 flex-wrap">
                {client.tags.split(',').map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 bg-white/10 text-white/60 rounded text-xs"
                  >
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Last interaction footer */}
          {client.last_interaction && (
            <div className="mt-4 pt-3 border-t border-white/10 text-center">
              <span className="text-xs text-white/30">
                Last interaction: {new Date(client.last_interaction).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
