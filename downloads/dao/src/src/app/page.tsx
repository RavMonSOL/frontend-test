'use client'
import { useState, useEffect } from 'react'
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react'
import { WalletModalProvider, WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { PhantomWalletAdapter, SolflareWalletAdapter } from '@solana/wallet-adapter-wallets'
import { clusterApiUrl } from '@solana/web3.js'
import DaoList from '@/components/DaoList'
import CreateDaoModal from '@/components/CreateDaoModal'
import '@solana/wallet-adapter-react-ui/styles.css'

export default function Home() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const wallets = [new PhantomWalletAdapter(), new SolflareWalletAdapter()]

  // Side letter scroll animation
  const [showBags, setShowBags] = useState(false)
  const [showDao, setShowDao] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === 'hero') {
              setShowBags(true)
              setShowDao(true)
            }
          }
        })
      },
      { threshold: 0.3 }
    )

    const hero = document.getElementById('hero')
    if (hero) observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  return (
    <ConnectionProvider endpoint={clusterApiUrl('devnet')}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <div className="relative min-h-screen">
            {/* Side Letters with Scroll Animation */}
            <div
              className={`fixed left-4 top-1/2 -translate-y-1/2 text-8xl md:text-9xl font-bold opacity-0 transition-opacity duration-700 select-none z-0 ${
                showBags ? 'opacity-15' : 'opacity-0'
              }`}
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              BAGS
            </div>
            <div
              className={`fixed right-4 top-1/2 -translate-y-1/2 text-8xl md:text-9xl font-bold opacity-0 transition-opacity duration-700 select-none z-0 ${
                showDao ? 'opacity-15' : 'opacity-0'
              }`}
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              DAO
            </div>

            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center bg-gradient-to-b from-black/60 to-transparent">
              <div className="text-white font-bold text-2xl tracking-wider cursor-pointer" style={{ fontFamily: 'Cinzel, serif' }}>
                BAGS
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="btn-primary text-base"
                >
                  Create DAO
                </button>
                <WalletMultiButton className="wallet-adapter-button" />
              </div>
            </nav>

            {/* Hero Section */}
            <section
              id="hero"
              className="min-h-screen flex items-center justify-center pt-20 bg-gradient-to-b from-[#82403c] via-[#8b4541] to-[#3e1e46]"
            >
              <div className="text-center px-4 max-w-5xl relative z-10">
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 bg-gradient-to-r from-white via-yellow-100 to-yellow-400 bg-clip-text text-transparent animate-fade-in-up" style={{ fontFamily: 'Cinzel, serif' }}>
                  BAGS
                  <br />
                  <span className="text-3xl md:text-5xl lg:text-6xl block mt-4 tracking-widest text-yellow-300">
                    DAO TOOLKIT
                  </span>
                </h1>
                <p className="text-lg md:text-2xl text-white/90 max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in-up animation-delay-200">
                  Create and manage decentralized autonomous organizations on Solana.
                  Full-stack governance built for the next generation of on-chain communities.
                </p>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="btn-primary text-lg md:text-xl px-10 py-5 animate-fade-in-up animation-delay-400"
                >
                  Launch Your DAO
                </button>
              </div>

              {/* Scroll indicator */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 animate-bounce">
                <span className="text-sm">Scroll</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
              </div>
            </section>

            {/* Features Section */}
            <section id="features" className="min-h-screen py-24 px-4 bg-[#3e1e46]">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-20">Why Bags DAO?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <FeatureCard
                    icon={
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-16 h-16">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                      </svg>
                    }
                    title="Lightning Fast"
                    description="Built on Solana for sub-second finality"
                  />
                  <FeatureCard
                    icon={
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-16 h-16">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                    }
                    title="Secure"
                    description="Audited smart contracts and best practices"
                  />
                  <FeatureCard
                    icon={
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-16 h-16">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                      </svg>
                    }
                    title="Customizable"
                    description="Adapt governance to your community needs"
                  />
                </div>
              </div>
            </section>

            {/* DAO List Section */}
            <section id="daos" className="min-h-screen py-24 px-4 bg-[#82403c]">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Active DAOs</h2>
                <DaoList />
              </div>
            </section>

            {/* Newsletter Section */}
            <section id="contact" className="min-h-screen py-24 px-4 bg-[#3e1e46] flex items-center justify-center">
              <div className="max-w-2xl mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">Stay Updated</h2>
                <p className="text-xl text-white/80 mb-10">
                  Get the latest updates on Bags DAO and the broader agent economy.
                </p>
                <div className="bg-black/30 backdrop-blur-xl border border-white/15 rounded-2xl p-8 md:p-12">
                  <form className="space-y-6 max-w-md mx-auto">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="newsletter-input"
                      required
                    />
                    <button type="submit" className="btn-primary w-full">
                      Subscribe
                    </button>
                  </form>
                  <p className="text-sm text-white/50 mt-8">
                    No spam, unsubscribe anytime.
                  </p>
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="py-10 text-center text-white/40 text-sm bg-gradient-to-t from-black to-transparent">
              <div className="flex flex-wrap justify-center gap-6 mb-4">
                <a href="#" className="hover:text-white transition">Documentation</a>
                <a href="#" className="hover:text-white transition">GitHub</a>
                <a href="#" className="hover:text-white transition">Twitter</a>
                <a href="#" className="hover:text-white transition">Blog</a>
              </div>
              <div>© {new Date().getFullYear()} Bags DAO Toolkit. Built on Solana.</div>
            </footer>

            {/* Create DAO Modal */}
            {showCreateModal && <CreateDaoModal onClose={() => setShowCreateModal(false)} />}
          </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  )
}

// Feature Card Component
function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="card-item">
      <div className="card-icon text-yellow-400">{icon}</div>
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  )
}
