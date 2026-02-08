'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function LyricsView() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-white overflow-hidden h-screen relative">
      {/* Dynamic Blurred Background */}
      <div 
        className="fixed inset-[-10%] w-[120%] h-[120%] z-0 blur-[80px] brightness-[0.5] bg-cover bg-center blurred-background"
      ></div>

      <div className="relative z-10 flex flex-col h-full w-full">
        {/* Top Navigation */}
        <header className="flex items-center justify-between px-10 py-6">
          <div className="flex items-center gap-4">
            <div className="size-8 text-primary">
              <span className="material-symbols-outlined text-3xl">graphic_eq</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight">Melodify</h2>
          </div>
          <div className="flex items-center gap-8">
            <nav className="flex gap-10">
              <Link className="opacity-70 hover:opacity-100 transition-opacity font-medium" href="/">Home</Link>
              <Link className="opacity-70 hover:opacity-100 transition-opacity font-medium" href="/artist">Artist</Link>
              <Link className="opacity-100 font-bold border-b-2 border-primary pb-1" href="/lyrics">Lyrics</Link>
            </nav>
            <div className="flex gap-4">
              <button className="glass p-2 rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined">settings</span>
              </button>
              <div className="size-10 rounded-full border-2 border-primary/50 overflow-hidden">
                <Image alt="User profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-mLoflbNx_KT_zT3dl6FJXnCQCtYdzDVEwf2oXpiPvNntshPUY67A-BgBVqip5onLHqNE7EwZP7nfOti_6ZCocYZourPkivjTqNy5zYB-REWvU9yO2iWRFzRNn1QTjOZplyaotJYqxqxzG3VHyWxTKAgmwZoCxCBhoDGsqjUJtwa0DKcarkVczSwBZEIQyHmSOIejp5xVIun0omRqv_E_EEyDgYAsHyW8_DO0MIgLWOU3CFe4fwKt6ZRxJXYbUqpY1Uzj41AIRg" width={40} height={40} />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 flex px-10 gap-10 items-center justify-center overflow-hidden pb-24">
          {/* Left Sidebar: Album Info */}
          <aside className="hidden lg:flex flex-col w-80 shrink-0">
            <div className="glass p-6 rounded-xl space-y-6">
              <div className="aspect-square w-full rounded-lg overflow-hidden shadow-2xl">
                <Image alt="Album Art" className="w-full h-full object-cover scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTo61lgvE90ZFuMLe7mJY4SltDIGoPWX7inpDpZJSvD4G5Yo4euG2RwUiYu5y9VpoQ8FAsfm_NTnb8frn2F6r9fDTMSPYh_DkL2F70SqWLj6FlIntUg5V06ck-8k-8g0UAF2h2tKzmT8cM3C_brDCb8V6mIN--IOSLppvIvIT7TqjG3UF6eP-unTCLFPyKBIUHEN0xYYd_6KsQ3nF1cq5GiPsfQQTr-G0mpOF7uu692N9hvXh4Wy89U20ZZl8TgnCRYGpcbyNk2A" width={320} height={320} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="bg-primary/20 text-primary text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">Now Playing</span>
                </div>
                <h1 className="text-2xl font-bold leading-tight">Neon Horizons</h1>
                <p className="text-white/60 text-lg">Cyber Architect</p>
              </div>
              <div className="flex gap-4 pt-2">
                <button className="flex-1 glass py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
                  <span className="material-symbols-outlined text-xl">favorite</span>
                </button>
                <button className="flex-1 glass py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-white/10 transition-colors">
                  <span className="material-symbols-outlined text-xl">share</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Center: Active Lyrics */}
          <section className="flex-1 h-full flex flex-col items-center justify-center text-center space-y-12 px-10">
            <div className="w-full max-w-3xl space-y-8 overflow-y-auto custom-scrollbar pr-4">
              <p className="text-3xl font-medium text-white/30 transition-all duration-700">The circuits hum in the dead of night</p>
              <p className="text-3xl font-medium text-white/40 transition-all duration-700">Searching for a signal, chasing the light</p>
              {/* Active Lyric */}
              <p className="text-6xl font-bold text-primary lyrics-shadow leading-tight py-4 transform scale-105 transition-all duration-500">
                Beneath the glow of a digital sun
              </p>
              <p className="text-3xl font-medium text-white/40 transition-all duration-700">Our journey has only just begun</p>
              <p className="text-3xl font-medium text-white/30 transition-all duration-700">Lost in the wires of a ghost machine</p>
            </div>
          </section>

          {/* Right: Upcoming Preview */}
          <aside className="hidden xl:flex flex-col w-80 shrink-0 h-full py-20">
            <div className="flex items-center gap-3 mb-6 px-4">
              <span className="material-symbols-outlined text-white/40">queue_music</span>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/40">Upcoming</h3>
            </div>
            <div className="space-y-8 px-4 opacity-50 overflow-hidden">
              <div className="space-y-2 border-l-2 border-white/10 pl-6">
                <p className="text-lg font-medium leading-relaxed">Where the shadows dance on a liquid screen</p>
              </div>
              <div className="space-y-2 border-l-2 border-white/10 pl-6">
                <p className="text-lg font-medium leading-relaxed">We are the echoes of a lost frequency</p>
              </div>
              <div className="space-y-2 border-l-2 border-white/10 pl-6">
                <p className="text-lg font-medium leading-relaxed">Building a world out of memories</p>
              </div>
              <div className="space-y-2 border-l-2 border-white/10 pl-6">
                <p className="text-lg font-medium leading-relaxed">Fading into the static reality</p>
              </div>
            </div>
          </aside>
        </main>

        {/* Player Controls */}
        <footer className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-5xl px-6">
          <div className="glass rounded-2xl p-4 flex flex-col gap-3 shadow-2xl">
            {/* Progress Bar */}
            <div className="flex items-center gap-4 px-2">
              <span className="text-xs font-medium text-white/60 w-10">2:14</span>
              <div className="flex-1 h-1.5 bg-white/10 rounded-full relative group cursor-pointer">
                <div className="absolute top-0 left-0 h-full w-[65%] bg-primary rounded-full shadow-[0_0_10px_rgba(127,19,236,0.8)]"></div>
                <div className="absolute top-1/2 left-[65%] -translate-y-1/2 size-3 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <span className="text-xs font-medium text-white/60 w-10">3:45</span>
            </div>
            {/* Controls row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <button className="hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-2xl">shuffle</span>
                </button>
                <button className="hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-2xl">skip_previous</span>
                </button>
                <button className="size-12 rounded-full bg-primary flex items-center justify-center hover:scale-105 transition-transform shadow-[0_0_20px_rgba(127,19,236,0.4)]">
                  <span className="material-symbols-outlined text-white text-3xl fill-1">pause</span>
                </button>
                <button className="hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-2xl">skip_next</span>
                </button>
                <button className="hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-2xl">repeat</span>
                </button>
              </div>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-xl text-white/60">volume_up</span>
                  <div className="w-24 h-1 bg-white/10 rounded-full relative overflow-hidden">
                    <div className="absolute top-0 left-0 h-full w-[80%] bg-white/60"></div>
                  </div>
                </div>
                <button className="glass p-2 rounded-lg text-primary">
                  <span className="material-symbols-outlined text-xl">lyrics</span>
                </button>
                <button className="hover:text-white transition-colors text-white/60">
                  <span className="material-symbols-outlined text-xl">fullscreen_exit</span>
                </button>
              </div>
            </div>
          </div>
        </footer>
      </div>
      
      <style jsx global>{`
        .lyrics-shadow {
          text-shadow: 0 0 20px rgba(127, 19, 236, 0.6);
        }
        .blurred-background {
          background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDFer-mB2Z1sulLEYKqomk_9gn46okLWMsVjtBB_w-fEXn1CW8877RshzkQPuMV3xcsYNKQJAPJu1i2uRFNd3OuGG-g8LwUuLIOt0ykMWqu5f_P6ylWvpxkAU_pp_gM9TMkQVVwFFvD7LPjKpsstZ4slVhdE4yYggHDyiM1HmFOdylt-VlITVPIFCEsC_5mLIybarPpJFH2mRkidOXTiKocH8vhkrmWdOt2XR9jSKZRekG8MQ1yTVIIoaR0tXS1c52X6zL6WeBwJQ');
        }
      `}</style>
    </div>
  );
}
