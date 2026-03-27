'use client'
import { useParams } from 'next/navigation'
import ProposalList from '@/components/ProposalList'

export default function DaoDashboard() {
  const { daoAddress } = useParams<{ daoAddress: string }>()
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">DAO Dashboard</h1>
      <p className="text-sm text-gray-500 mb-8 font-mono">Address: {daoAddress}</p>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Proposals</h2>
        <a href={`/dao/${daoAddress}/propose`} className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium">New Proposal</a>
      </div>
      <ProposalList daoAddress={daoAddress as string} />
    </div>
  )
}