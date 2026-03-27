'use client'
import { useEffect, useState, useCallback } from 'react'
import useDao from '@/hooks/useDao'

export default function ProposalList({ daoAddress }: { daoAddress: string }) {
  const { program, error: daoError } = useDao()
  const [proposals, setProposals] = useState<any[]>([])

  const fetchProposals = useCallback(async () => {
    if (!program || !daoAddress) return
    try {
      const fetched = await program.account.proposal.all([{ memcmp: { offset: 8, bytes: daoAddress } }])
      const formatted = fetched.map(p => {
        try {
          const account = p.account as any
          return {
            id: p.publicKey.toBase58(),
            title: account.title || '',
            description: account.description || '',
            yes_votes: (account.yesVotes as any)?.toString() || '0',
            no_votes: (account.noVotes as any)?.toString() || '0',
            executed: !!account.executed
          }
        } catch (e) {
          console.warn('Failed to parse proposal account', e)
          return null
        }
      }).filter(Boolean) as any[]
      setProposals(formatted)
    } catch (err: any) {
      console.error('Failed to fetch proposals:', err)
      if (err.message?.includes('_bn')) {
        console.error('Detected _bn error - likely program not deployed or IDL mismatch')
      }
      setProposals([])
    }
  }, [program, daoAddress])

  useEffect(() => {
    fetchProposals()
    if (program && daoAddress) {
      const interval = setInterval(fetchProposals, 30000)
      return () => clearInterval(interval)
    }
  }, [program, daoAddress, fetchProposals])

  if (daoError) {
    return (
      <div className="p-4 bg-yellow-900/30 border border-yellow-700 rounded-lg">
        <p className="text-yellow-400">Program error: {daoError}</p>
        <p className="text-gray-400 text-sm mt-2">The DAO contract may not be deployed yet.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {proposals.length === 0 ? (
        <p className="text-gray-500 italic">No proposals yet.</p>
      ) : (
        proposals.map((prop) => (
          <div key={prop.id} className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-2">{prop.title}</h3>
            <p className="text-gray-400 mb-4">{prop.description}</p>
            <div className="flex space-x-4 mb-4 text-sm">
              <span>✅ Yes: {prop.yes_votes}</span>
              <span>❌ No: {prop.no_votes}</span>
            </div>
            <a href={`/dao/${daoAddress}/proposal/${prop.id}`} className="text-blue-400 hover:underline">
              View & Vote →
            </a>
          </div>
        ))
      )}
    </div>
  )
}