'use client'
import { useParams, useRouter } from 'next/navigation'
import { useWallet } from '@solana/wallet-adapter-react'
import { PublicKey, Connection, clusterApiUrl } from '@solana/web3.js'
import * as anchor from '@coral-xyz/anchor'
import idl from '@/idl/bags_dao.json'

export default function ProposalDetail() {
  const { proposalId } = useParams<{ proposalId: string }>()
  const router = useRouter()
  const { publicKey, signTransaction, sendTransaction } = useWallet()

  const castVote = async (approve: boolean) => {
    if (!publicKey) return alert('Connect wallet')
    try {
      const provider = new anchor.AnchorProvider(new Connection(clusterApiUrl('devnet'), 'confirmed'), { publicKey, signTransaction, sendTransaction } as any, {})
      const program = new anchor.Program(idl as anchor.Idl, new PublicKey(process.env.NEXT_PUBLIC_PROGRAM_ID!), provider)
      await program.methods.vote(new anchor.BN(0), approve).accounts({ proposal: new PublicKey(proposalId), user: publicKey } as any).rpc()
      alert(`Voted ${approve ? 'Yes' : 'No'}`)
    } catch (e: any) { alert(e.message) }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <button onClick={() => router.back()} className="text-gray-400 hover:text-white mb-4">? Back</button>
      <div className="bg-gray-800 rounded-lg p-8 text-center">
        <h1 className="text-2xl font-bold mb-2">Vote on Proposal</h1>
        <p className="text-sm text-gray-500 font-mono mb-8">Proposal ID: {proposalId}</p>
        <div className="flex space-x-4">
          <button onClick={() => castVote(true)} className="flex-1 bg-green-600 hover:bg-green-700 py-3 rounded font-bold">Vote YES</button>
          <button onClick={() => castVote(false)} className="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded font-bold">Vote NO</button>
        </div>
      </div>
    </div>
  )
}