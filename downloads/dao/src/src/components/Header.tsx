'use client'
import dynamic from 'next/dynamic'
const WalletMultiButtonDynamic = dynamic(async () => (await import('@solana/wallet-adapter-react-ui')).WalletMultiButton, { ssr: false })
export default function Header({ onCreate }: { onCreate: () => void }) {
  return (
    <header className="border-b border-gray-800 py-4 px-6 flex justify-between items-center">
      <div className="flex items-center space-x-2"><span className="text-2xl">??</span><h1 className="text-xl font-bold">Bags DAO Toolkit</h1></div>
      <div className="flex items-center space-x-4">
        <button onClick={onCreate} className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium transition">Create DAO</button>
        <WalletMultiButtonDynamic className="!bg-gray-700 hover:!bg-gray-600" />
      </div>
    </header>
  )
}