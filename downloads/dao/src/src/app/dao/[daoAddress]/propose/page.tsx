'use client'
import { useParams, useRouter } from 'next/navigation'
import { useState, useCallback } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { PublicKey, SystemProgram, Connection, clusterApiUrl } from '@solana/web3.js'
import * as anchor from '@coral-xyz/anchor'
import idl from '@/idl/bags_dao.json'

export default function CreateProposalPage() {
  const { daoAddress } = useParams<{ daoAddress: string }>()
  const router = useRouter()
  const { publicKey, signTransaction, sendTransaction } = useWallet()
  const [title, setTitle] = useState(''); const[description, setDescription] = useState(''); const [loading, setLoading] = useState(false)

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    if (!publicKey || !signTransaction || !sendTransaction) return alert('Connect wallet')
    setLoading(true)
    try {
      const provider = new anchor.AnchorProvider(new Connection(clusterApiUrl('devnet'), 'confirmed'), { publicKey, signTransaction, sendTransaction } as any, {})
      const programID = new PublicKey(process.env.NEXT_PUBLIC_PROGRAM_ID!)
      const program = new anchor.Program(idl as anchor.Idl, programID, provider)
      const daoPK = new PublicKey(daoAddress)
      const proposalId = new anchor.BN(Date.now())
      const [proposalPda] = PublicKey.findProgramAddressSync([Buffer.from('proposal'), daoPK.toBuffer(), proposalId.toArrayLike(Buffer, 'le', 8)], programID)
      await program.methods.createProposal(title, description, proposalId).accounts({ proposal: proposalPda, dao: daoPK, user: publicKey, systemProgram: SystemProgram.programId } as any).rpc()
      alert('Proposal created!')
      router.push(`/dao/${daoAddress}`)
    } catch (err: any) { alert(err.message) } finally { setLoading(false) }
  },[publicKey, signTransaction, sendTransaction, title, description, daoAddress, router])

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Create Proposal</h1>
      <form onSubmit={handleSubmit} className="space-y-6 bg-gray-800 p-6 rounded-lg">
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full bg-gray-700 rounded px-3 py-2 text-white" required />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" rows={6} className="w-full bg-gray-700 rounded px-3 py-2 text-white" required />
        <div className="flex space-x-3">
          <button type="button" onClick={() => router.back()} className="flex-1 bg-gray-700 py-3 rounded">Cancel</button>
          <button type="submit" disabled={loading} className="flex-1 bg-blue-600 py-3 rounded">{loading ? 'Creating...' : 'Create'}</button>
        </div>
      </form>
    </div>
  )
}