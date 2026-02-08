'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function ArtistProfile() {
  return (
    <div className="flex h-screen overflow-hidden text-slate-900 dark:text-white font-display">
      {/* Sidebar Navigation */}
      <aside className="w-64 glass-sidebar hidden lg:flex flex-col h-full z-50">
        <div className="p-6 flex flex-col h-full text-white">
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-primary p-2 rounded-lg">
              <span className="material-symbols-outlined text-white text-2xl">graphic_eq</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight">Melodify</h1>
          </div>
          <nav className="flex flex-col gap-1 grow">
            <Link className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all" href="/">
              <span className="material-symbols-outlined">home</span>
              <span className="font-medium">Home</span>
            </Link>
            <Link className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all" href="/search">
              <span className="material-symbols-outlined">explore</span>
              <span className="font-medium">Browse</span>
            </Link>
            <Link className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all" href="/profile">
              <span className="material-symbols-outlined">library_music</span>
              <span className="font-medium">Library</span>
            </Link>
            <Link className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-all" href="/lyrics">
              <span className="material-symbols-outlined">lyrics</span>
              <span className="font-medium">Lyrics</span>
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative scroll-smooth bg-background-dark text-white">
        {/* Cinematic Header Section */}
        <section className="relative h-[60vh] min-h-125 w-full flex items-end">
          <div className="absolute inset-0 z-0">
            <Image className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlYLhNv9Pv_GvNE2wPrEMWYaLoEB5OpUqnenfEl_10pAgLRjc6nZyfJd9Fzh_g4P6RraFtWLg731VzRt385G0DEZcHGCdZWjPqm5xI5hnjQ0gOFoYVzfv0vhIS5EMmrfWHdiN-thYAzhHv8CrfzaCSN6JO390AfWpDa1qSxTp_RRCX005CPZ1s7iPMpdWPVC1eyx_tO16f_f3saTOEwOIJQ9r3lcCCvCii-S6e48VMjV7nkOTdJiuD8a3EA2gnpv3B1U59wvwQTQ" alt="Artist Header" fill sizes="100vw" style={{objectFit: 'cover'}} />
            <div className="absolute inset-0 hero-gradient"></div>
          </div>
          <div className="relative z-10 p-8 lg:p-16 w-full max-w-7xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-blue-400 fill-1 text-xl">verified</span>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-100/80">Verified Artist</span>
            </div>
            <h1 className="text-6xl lg:text-9xl font-bold tracking-tighter mb-6 text-white drop-shadow-2xl">
              Astra Luna
            </h1>
            <div className="flex items-center gap-6">
              <p className="text-slate-300 font-medium flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">groups</span>
                4,821,309 Monthly Listeners
              </p>
            </div>
          </div>
        </section>

        {/* Action Bar */}
        <div className="px-8 lg:px-16 py-8 max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <button className="flex items-center gap-2 px-8 py-4 bg-primary hover:bg-primary/90 rounded-full text-white font-bold transition-transform active:scale-95 shadow-lg shadow-primary/25">
              <span className="material-symbols-outlined fill-1">play_arrow</span>
              PLAY
            </button>
            <button className="flex items-center gap-2 px-8 py-4 glass hover:bg-white/10 rounded-full text-white font-bold transition-all border border-white/20">
              FOLLOWING
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Popular Tracks */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-6">Popular Tracks</h2>
              <div className="space-y-1">
                <div className="group flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-all">
                  <span className="w-6 text-center text-slate-500 group-hover:hidden">1</span>
                  <span className="w-6 text-center text-primary material-symbols-outlined hidden group-hover:block fill-1">play_arrow</span>
                  <Image className="size-12 rounded-lg object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSc6oooeXnxLd9-7-4wonaa0VMrTOGDPajX7BdgM7rTLQKVf43xlQfCtg4M16fSI4VnFD6mk5LwEhb0l81Zlor-DcowCMylRTHa4-FzgSXfjB3PlO81uMXrRvTg0fFi0pTWIZhmn52hoWZCJB4s07ubLQnQkcZPEPJ3cKATDR1WWfaIJFSCXzUcHS0sieTBhpPFSqCJXQKKwnk04DWuu1sHaMEI58eERTJmfzYQffpegW98fyDol1s2qExtc9ZFjKkEb1p3S0W_g" alt="Track" width={48} height={48} />
                  <div className="flex-1">
                    <p className="font-bold group-hover:text-primary transition-colors">Midnight Resonance</p>
                    <p className="text-xs text-slate-500">Stellar Drift</p>
                  </div>
                  <span className="text-sm text-slate-500">4:03</span>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="glass rounded-2xl p-6 h-fit">
              <h2 className="text-xl font-bold mb-4">About</h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Astra Luna is a pioneer of the neo-synthwave movement, blending ethereal vocals with hard-hitting electronic production.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
