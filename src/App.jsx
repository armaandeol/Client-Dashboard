import { useState, useEffect } from 'react'
import { geocodeClients } from './geocode'
import MapDashboard from './MapDashboard'

const SHEET_URL = 'https://script.google.com/macros/s/AKfycbxJtF1YL2T0GqZoJ2kWWbbpt1sUDloHw79heHSsl_N2qv40nRV5nM_TXDsSfA3HNCsn/exec'

function App() {
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [geocodeProgress, setGeocodeProgress] = useState('')

  useEffect(() => {
    fetchClients()
  }, [])

  const fetchClients = async () => {
    try {
      setLoading(true)
      setError(null)

      setGeocodeProgress('Fetching client data...')
      const response = await fetch(SHEET_URL, { cache: 'no-store' })
      if (!response.ok) throw new Error('Failed to fetch data')
      const data = await response.json()

      setGeocodeProgress('Resolving locations...')
      const geocoded = await geocodeClients(data)

      setClients(geocoded)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
      setGeocodeProgress('')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto"></div>
          <p className="mt-4 text-gray-400">{geocodeProgress || 'Loading...'}</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="bg-red-900/50 border border-red-700 rounded-lg p-6 max-w-md">
          <h2 className="text-red-300 font-semibold text-lg mb-2">Error Loading Data</h2>
          <p className="text-red-400">{error}</p>
          <button
            onClick={fetchClients}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return <MapDashboard clients={clients} />
}

export default App
