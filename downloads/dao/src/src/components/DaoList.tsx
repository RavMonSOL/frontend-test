'use client'
import useDao from '@/hooks/useDao'
export default function DaoList() {
  const { daos } = useDao()
  return (
    <section>
      <h3 className="text-2xl font-bold mb-6">Active DAOs</h3>
      {daos.length === 0 ? (<div className="text-gray-500 italic">No DAOs found. Be the first to create one!</div>) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {daos.map((dao) => (
            <div key={dao.pubkey} className="bg-gray-800 rounded-lg p-6 hover:bg-gray-750 transition">
              <h4 className="text-xl font-bold mb-2">{dao.name}</h4>
              <p className="text-gray-400 mb-6">{dao.description}</p>
              <a href={`/dao/${dao.pubkey}`} className="block text-center bg-blue-600 hover:bg-blue-700 py-2 rounded font-medium">View Dashboard</a>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}