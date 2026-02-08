'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function SearchResults() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white min-h-screen font-display">
      <div className="flex h-screen overflow-hidden">
        {/* Side Navigation */}
        <aside className="w-72 glass-effect border-r border-white/10 flex flex-col z-20">
          <div className="p-8">
            <div className="flex items-center gap-3 mb-10">
              <div className="bg-primary size-10 rounded-full flex items-center justify-center neon-glow">
                <span className="material-symbols-outlined text-white">graphic_eq</span>
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white">Melodify</h1>
                <p className="text-primary text-xs font-medium uppercase tracking-widest">Premium</p>
              </div>
            </div>
            <nav className="space-y-2">
              <Link className="flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-white transition-colors" href="/">
                <span className="material-symbols-outlined">home</span>
                <span className="font-medium">Home</span>
              </Link>
              <Link className="flex items-center gap-4 px-4 py-3 bg-primary/20 text-white rounded-xl border border-primary/30" href="/search">
                <span className="material-symbols-outlined">search</span>
                <span className="font-medium">Search</span>
              </Link>
              <Link className="flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-white transition-colors" href="#">
                <span className="material-symbols-outlined">library_music</span>
                <span className="font-medium">Your Library</span>
              </Link>
              <Link className="flex items-center gap-4 px-4 py-3 text-slate-400 hover:text-white transition-colors" href="/lyrics">
                <span className="material-symbols-outlined">lyrics</span>
                <span className="font-medium">Lyrics</span>
              </Link>
            </nav>
            <div className="mt-10">
              <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Playlists</p>
              <div className="space-y-1">
                <Link className="flex items-center gap-4 px-4 py-2 text-slate-400 hover:text-white transition-colors text-sm" href="/playlist">
                  <span className="material-symbols-outlined text-xl">add_box</span>
                  <span>Create Playlist</span>
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-auto p-6">
            <div className="glass-effect rounded-2xl p-4 border border-white/5">
              <p className="text-xs text-slate-400 mb-2">Currently Playing</p>
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-lg overflow-hidden relative">
                  <Image 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiPBbr_IjmZqZEehiMRq0OkuyJuYsKyQ3rN9KvDP1jnB3CO6SgZ3gDOiE44ZvSWvmZSYS_WRwsZDUOQ1Iv0dsdIRIapT7Z0j69xMYuDyAJRnVWp3w60BbVzV_ZapLovNwBbkd_D_VPZkS6GEt3S82EQXdooIKQQ7ygy64e4XfZs0LaExhpK055qdyAS1SP3vfyp0Go_EMm0zP6Kai2dsig4N0zID0S1x4HwcFCXIEPZX8xj05ApBC9l5DG_d9B7I4GFPDVX9d88g" 
                    alt="Current Song"
                    fill
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="overflow-hidden">
                  <p className="text-sm font-bold truncate">Stardust Echoes</p>
                  <p className="text-xs text-slate-500 truncate">Nebula Dreams</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col h-full overflow-y-auto relative bg-background-dark">
          {/* Background Orbs */}
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] -z-10"></div>
          
          {/* Sticky Top Header */}
          <header className="sticky top-0 z-30 p-8 pb-4 space-y-6 bg-background-dark/80 backdrop-blur-xl">
            {/* Search Bar Container */}
            <div className="flex items-center gap-4 max-w-3xl">
              <div className="relative flex-1 group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                <input 
                  className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-white placeholder-slate-500 font-display text-lg" 
                  placeholder="Search for artists, songs, or podcasts" 
                  type="text" 
                  defaultValue="Midnight Melodies"
                />
              </div>
              <button className="bg-primary hover:bg-primary/80 text-white rounded-full size-12 flex items-center justify-center transition-all neon-glow">
                <span className="material-symbols-outlined">tune</span>
              </button>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex gap-3 overflow-x-auto pb-2 custom-scrollbar">
              {['All', 'Songs', 'Artists', 'Albums', 'Playlists', 'Podcasts'].map((tab, i) => (
                <button 
                  key={tab} 
                  className={`px-6 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors border ${i === 0 ? 'bg-primary text-white border-primary/50 neon-glow' : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/5'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </header>

          <div className="px-8 pb-12 space-y-12">
            {/* Top Result & Featured */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-4">
                <h2 className="text-2xl font-bold tracking-tight px-1">Top Result</h2>
                <div className="glass-effect rounded-3xl p-8 group hover:bg-white/10 transition-all cursor-pointer border border-white/10 relative overflow-hidden h-70 flex flex-col justify-end">
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent z-0"></div>
                  <Image 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzZs0FYhQvHGQpSDuMrglFXm2plOip8t1krzKdEqvFcTIl_FvcZuolhya7tS9ezphYY0sfC6o4mTlofcGWtOYWFp6OsQ8T7LA1Sg7z1G8Qftggk-Nh6QI0YZj-pkv4AljRq1aSAa_JDiimG1-L6wPjGGX_Gjq4xexQZy0PQB-darzgXjKGUbD_fbk9Kuitp08-tC_DYO91IZuoQAizQiJ1J86PFnRuU4Z5PlVp7s8EJ2MDQl0IkakojJ5Hec4eTkwmdiHeTVtrlg" 
                    alt="Midnight Melodies"
                    fill
                    className="absolute inset-0 w-full h-full object-cover -z-10 scale-100 group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="relative z-10 flex items-end justify-between">
                    <div>
                      <span className="px-3 py-1 rounded-full bg-primary/40 text-xs font-bold uppercase tracking-widest text-white border border-primary/50 backdrop-blur-md">Artist</span>
                      <h3 className="text-4xl font-bold mt-3 mb-1">Midnight Melodies</h3>
                      <p className="text-slate-300 font-medium">1.2M Monthly Listeners</p>
                    </div>
                    <button className="size-16 rounded-full bg-primary flex items-center justify-center text-white neon-glow translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="material-symbols-outlined text-4xl fill-1">play_arrow</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Songs List Snippet */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-2xl font-bold tracking-tight">Songs</h2>
                  <button className="text-sm font-semibold text-primary hover:underline">Show all</button>
                </div>
                <div className="space-y-1">
                  {[
                    { title: "Midnight City Lights", album: "Midnight Melodies • Neon Nights", time: "3:42", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDi5F9VpF4wwb_CD1KXgw3Ws09BcqjDvWYBAPJ_6SGpc9NRRuuZkfsCIcySPmI5PXa7-1unyHpBDFqmXfUUbdUeYLbLNXraO8aqsGPSKUMEE14B6lDkXimQY0gQaJA5bsacRC2NBpRgndigAA9o8wiZ9k3wh8j9USPxgAkOoY2fe66hI7cdpPfSXCw-OZnuduwrZGwYvTBYVhYPcvq7MuslLXIKfspCl4IlspfTUEG_wIKjWQL12cvDr-5C2RYoRqAeYkIRjMvATw" },
                    { title: "Violet Dreams", album: "Midnight Melodies • Dreamscapes", time: "4:15", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAuur9zJvsKw3z1CqEsGjL3yNgEx6PskppgYRn43Ps93dPvNMtliHy9pfwvgKcEFTN7afyq1yERQNaCxC-IqSAKmuL3DyLQ6XO4j_erqNwZfo03BVsnykU9N2m4hgb0tykF7OD2-WhYoNNtgW9407A2KS5IfnjgKWwCByMOjtvX8CPWfeB-zKUFisEudgtYJiPQgPw7_Hg-j66psF1ODX-qrX6GgLK7OW_zmysh1Gl0cJXiAKd1nAFGXVovNvqOUMCL6BGVG_F_sQ" },
                  ].map((song, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-colors group">
                      <div className="size-12 rounded-lg flex items-center justify-center relative overflow-hidden shrink-0">
                        <Image src={song.img} alt={song.title} fill className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="material-symbols-outlined text-white fill-1">play_arrow</span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-white group-hover:text-primary transition-colors truncate">{song.title}</p>
                        <p className="text-sm text-slate-500 truncate">{song.album}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-slate-500 text-sm font-mono">{song.time}</span>
                        <button className="text-slate-500 hover:text-white">
                          <span className="material-symbols-outlined">more_horiz</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>

      <style jsx global>{`
        .glass-effect {
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          background: rgba(25, 16, 34, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }
        .neon-glow {
          box-shadow: 0 0 20px rgba(127, 19, 236, 0.3);
        }
      `}</style>
    </div>
  );
}
