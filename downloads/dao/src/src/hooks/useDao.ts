'use client'
import { useState, useEffect, useCallback } from 'react'
import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { PublicKey } from '@solana/web3.js'
import * as anchor from '@coral-xyz/anchor'
import idl from '@/idl/bags_dao.json'

export default function useDao() {
  const { connection } = useConnection()
  const wallet = useWallet()
  const [program, setProgram] = useState<anchor.Program | null>(null)
  const [daos, setDaos] = useState<any[]>([])
  const [error, setError] = useState<string | null>(null)

  const initProgram = useCallback(async () => {
    if (!connection) return
    try {
      const provider = new anchor.AnchorProvider(
        connection,
        wallet.publicKey ? wallet : { publicKey: PublicKey.default } as any,
        { commitment: 'confirmed' }
      )
      const programIdStr = process.env.NEXT_PUBLIC_PROGRAM_ID
      if (!programIdStr) {
        setError('Program ID not configured')
        return
      }
      const programId = new PublicKey(programIdStr)
      const prog = new anchor.Program(idl as anchor.Idl, programId, provider)
      setProgram(prog)
      setError(null)
    } catch (err: any) {
      console.error('Failed to initialize program:', err)
      setError(err.message)
      setProgram(null)
    }
  }, [connection, wallet.publicKey])

  useEffect(() => {
    initProgram()
  }, [initProgram])

  const fetchDaos = useCallback(async () => {
    if (!program) return
    try {
      const fetchedDaos = await program.account.dao.all()
      const formatted = fetchedDaos.map(d => {
        try {
          const account = d.account as any
          return {
            pubkey: d.publicKey.toBase58(),
            name: account.name || '',
            description: account.description || '',
            proposalCount: (account.proposalCount as any)?.toString() || '0'
          }
        } catch (e) {
          console.warn('Failed to parse DAO account', e)
          return null
        }
      }).filter(Boolean) as any[]
      setDaos(formatted)
    } catch (err: any) {
      console.error('Failed to fetch DAOs:', err)
      setDaos([])
    }
  }, [program])

  useEffect(() => {
    if (program) {
      fetchDaos()
      // Refresh every 30 seconds
      const interval = setInterval(fetchDaos, 30000)
      return () => clearInterval(interval)
    }
  }, [program, fetchDaos])

  return { program, daos, error, refresh: fetchDaos }
}