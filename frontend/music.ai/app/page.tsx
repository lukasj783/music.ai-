import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-white font-display min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-72 h-screen sticky top-0 flex flex-col border-r border-white/5 bg-black/20">
        <div className="p-6">
          <h1 className="text-2xl font-bold tracking-tighter"><span className="text-primary">music</span>.AI</h1>
        </div>
        <nav className="flex-1 flex flex-col justify-between px-4 overflow-y-auto">
          <div className="space-y-1">
            <Link className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/10 text-white" href="/">
              <span className="material-symbols-outlined">home</span>
              <span className="text-sm font-semibold">Home</span>
            </Link>
            <Link className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all" href="/search">
              <span className="material-symbols-outlined">explore</span>
              <span className="text-sm font-semibold">Explore</span>
            </Link>
            <Link className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all" href="/profile">
              <span className="material-symbols-outlined">library_music</span>
              <span className="text-sm font-semibold">Library</span>
            </Link>
            <Link className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all" href="/lyrics">
              <span className="material-symbols-outlined">lyrics</span>
              <span className="text-sm font-semibold">Lyrics</span>
            </Link>
          </div>
          <div className="pt-8 space-y-1">
            <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2">Your Collection</p>
            <Link className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all" href="#">
              <span className="material-symbols-outlined">favorite</span>
              <span className="text-sm font-semibold">Liked Songs</span>
            </Link>
            <Link className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all" href="/playlist">
              <span className="material-symbols-outlined">playlist_add</span>
              <span className="text-sm font-semibold">Create Playlist</span>
            </Link>
          </div>
        </nav>
        <div className="p-6">
          <div className="bg-linear-to-br from-primary to-purple-800 rounded-2xl p-4 relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-white text-sm font-bold">Upgrade to Pro</p>
              <p className="text-white/70 text-[10px] mb-3">Ad-free music & higher quality audio</p>
              <button className="w-full bg-white text-primary text-xs font-bold py-2 rounded-lg hover:bg-slate-100 transition-colors">Go Premium</button>
            </div>
            <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-7xl text-white/10 rotate-12 group-hover:rotate-0 transition-transform">workspace_premium</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-y-auto custom-scrollbar bg-background-dark">
        {/* Header */}
        <header className="flex items-center justify-between px-10 py-6 sticky top-0 z-10 bg-background-dark/80 backdrop-blur-md">
          <div className="relative w-96">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-xl">search</span>
            <input className="w-full bg-white/5 border-none focus:ring-2 focus:ring-primary text-white pl-12 pr-4 py-2.5 rounded-full text-sm placeholder:text-slate-500 transition-all" placeholder="Search artists, songs, or albums" type="text" />
          </div>
          <div className="flex items-center gap-6">
            <button className="relative text-slate-400 hover:text-white transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border-2 border-background-dark"></span>
            </button>
            <button className="text-slate-400 hover:text-white transition-colors">
              <span className="material-symbols-outlined">settings</span>
            </button>
            <Link href="/profile" className="h-10 w-10 rounded-full border-2 border-primary/40 p-0.5 block">
              <Image alt="User Profile" className="w-full h-full rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3cXwPE5-hutjKKKTHSyLD6Uj1_R_vKrdsoEH-s9y6-0PoXXFrKornI6PFO58PLH1oQBZIl2Hiks10aurMkBZfVPPjKd44XJJAAJOztc9nKKxYJrTCQGOLgb1JekmlPHycyNxNTjHTlPL9z0_2FtSZoS6p63IZDgB92zq6G8sqx80JEpqDYgTXs-UxP8Zb3Q-BzvoY_tm1TN-fh-YYJ2yX8-erf2z6uGn7Eiv0nRtkKS0OLiHeq55fYA70rBBsIC-0BL4iexTh4w" width={40} height={40} />
            </Link>
          </div>
        </header>

        <div className="px-10 pb-32">
          {/* New Releases */}
          <section className="mt-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold tracking-tight">New Releases</h2>
              <Link className="text-sm font-medium text-primary hover:underline" href="#">See all</Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              <div className="album-card group cursor-pointer">
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-3">
                  <Image className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6jSIHpbcykE85oriJxv27_aSTA6tKOFlH43nGfp9RA32mlOWq_0zURCTsunMuR6ZlRPVFvNAvdHUBg5f9DZHVIUEd6RZUo6ddThm0rU8poA2t7RshmcNZPAKFQhk8CJVLxJNTQNfJP-Yu_BRtftRsJQIB3NEkfvqqruLBj8gtFyGExPOhUUiS7pk5QHeR6F-JblDS8ey3GkYG9Zl4jaza1JL0qKFDU_i61wtKpVi02ubY5sEE1IM03ZWEPun8SxHZ42jpdviBtA" alt="Album Cover" width={200} height={200} />
                  <div className="play-overlay absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 transition-opacity duration-300">
                    <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/40 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      <span className="material-symbols-outlined text-white text-3xl fill-1">play_arrow</span>
                    </div>
                  </div>
                </div>
                <h3 className="font-bold text-sm truncate">Midnight City</h3>
                <p className="text-slate-500 text-xs">M83</p>
              </div>
              <div className="album-card group cursor-pointer">
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-3">
                  <Image className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOtovhz0YG57TIa9XeE84e8BTo1XHjpIrtGtpuDjEnxzJOJ2fXsijbOA7b0kOMNQa86UWlBvRCqEV2dETaKU4aAlyr8_4D-hDlEbldE8LiBs_nc7FFdx9KijnrYzcMN_Ehg2Z7iZPi9PY5ZnbxxVD5MFUoGBMzwilYmxIDUOJEjKxCh5MOYnI0tz1NApRAmVTBPdwhnqDG_earKg6Qye7xF9fEV8h7mnBvlJa8x_StgunZxNqoxtNMEsKliBiOOJibwfn4fiDprQ" alt="Album Cover" width={200} height={200} />
                  <div className="play-overlay absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 transition-opacity duration-300">
                    <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/40 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      <span className="material-symbols-outlined text-white text-3xl fill-1">play_arrow</span>
                    </div>
                  </div>
                </div>
                <h3 className="font-bold text-sm truncate">Starboy</h3>
                <p className="text-slate-500 text-xs">The Weeknd</p>
              </div>
            </div>
          </section>

          {/* Popular Artists */}
          <section className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold tracking-tight">Popular Artists</h2>
            </div>
            <div className="flex items-center gap-10 overflow-x-auto pb-4 custom-scrollbar">
              <Link href="/artist" className="flex flex-col items-center gap-3 min-w-30 group cursor-pointer transition-transform hover:scale-105">
                <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition-all p-1">
                  <Image className="w-full h-full rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlYLhNv9Pv_GvNE2wPrEMWYaLoEB5OpUqnenfEl_10pAgLRjc6nZyfJd9Fzh_g4P6RraFtWLg731VzRt385G0DEZcHGCdZWjPqm5xI5hnjQ0gOFoYVzfv0vhIS5EMmrfWHdiN-thYAzhHv8CrfzaCSN6JO390AfWpDa1qSxTp_RRCX005CPZ1s7iPMpdWPVC1eyx_tO16f_f3saTOEwOIJQ9r3lcCCvCii-S6e48VMjV7nkOTdJiuD8a3EA2gnpv3B1U59wvwQTQ" alt="Artist" width={112} height={112} />
                </div>
                <p className="text-xs font-bold text-center">Astra Luna</p>
              </Link>
              <div className="flex flex-col items-center gap-3 min-w-30 group cursor-pointer opacity-80 hover:opacity-100">
                <div className="w-28 h-28 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition-all p-1">
                  <Image className="w-full h-full rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiWM5ksFHzUwVldukKqwYnZmHGRSzmNY1I6_25BwIw7AB3i3PjpbZmgJAViaEOSLb9zXAJQuupFgt4gw38USegiXOI2aQdRy9PXOJFVvqm4p-soEqK8XsPrqsFkPkVg_liO3abKNH1NN7m7IPpuU8z4wD97oRXcCZp2thMYS_meD9oYDtC8lOw7T07BBv0SQfclSJXU1Fwa_WOsAWvTc1K7QgfcpRcSEcf297TDYasKqYA0Fh7TYRlsOh4OY9HP-9byBj9cx2NFQ" alt="Artist" width={112} height={112} />
                </div>
                <p className="text-xs font-bold text-center">The Weeknd</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Playback Bar */}
      <footer className="fixed bottom-0 left-0 right-0 h-24 glass-player z-30 px-6 flex items-center justify-between">
        <div className="flex items-center gap-4 w-1/4">
          <div className="relative w-14 h-14 rounded-lg overflow-hidden group">
            <Image className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCo1TIdSBSv6h6z-OZ76CvKRaMLvZ8Y6z36X4_yxorm0WBLwaMA2CE-ibQRQDLD35MExxr5tea09dTZu4hmkXeAaus8LLSkRg0utmGzEPbKpHzMgjOq7PywHOOn5ZzNfv76SNMFYqxW8F8PbXr1F1THOorCSWhpjB87W1lgSNjzjgZwEk1l_GKyyXBfii5ZVvosGY9flHlIU586MmbD2ntrf7BN2KjL8eb_UQg5pQCqbaf4seolPXWwBrnQAvwRiWnosnVYMjGamg" alt="Current Song" width={56} height={56} />
          </div>
          <div>
            <h4 className="text-sm font-bold truncate max-w-37.5">Midnight City</h4>
            <p className="text-[10px] text-slate-400">M83</p>
          </div>
          <button className="ml-2 text-primary">
            <span className="material-symbols-outlined text-lg fill-1">favorite</span>
          </button>
        </div>

        <div className="flex flex-col items-center gap-2 w-2/4">
          <div className="flex items-center gap-6">
            <button className="text-slate-400 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-xl">shuffle</span>
            </button>
            <button className="text-slate-300 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl fill-1">skip_previous</span>
            </button>
            <button className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-2xl fill-1">pause</span>
            </button>
            <button className="text-slate-300 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl fill-1">skip_next</span>
            </button>
            <button className="text-primary transition-colors">
              <span className="material-symbols-outlined text-xl">repeat</span>
            </button>
          </div>
          <div className="flex items-center gap-3 w-full max-w-xl">
            <span className="text-[10px] font-bold text-slate-500 w-8 text-right">2:15</span>
            <div className="flex-1 h-1 bg-white/10 rounded-full relative overflow-hidden group cursor-pointer">
              <div className="absolute top-0 left-0 h-full w-[60%] bg-primary shadow-[0_0_10px_rgba(127,19,236,0.6)]"></div>
            </div>
            <span className="text-[10px] font-bold text-slate-500 w-8">4:03</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-4 w-1/4">
          <Link href="/lyrics" className="text-slate-400 hover:text-white transition-colors">
            <span className="material-symbols-outlined text-xl">lyrics</span>
          </Link>
          <div className="flex items-center gap-2 group">
            <span className="material-symbols-outlined text-slate-400 text-xl group-hover:text-white">volume_up</span>
            <div className="w-24 h-1 bg-white/10 rounded-full relative cursor-pointer">
              <div className="absolute top-0 left-0 h-full w-2/3 bg-slate-300 group-hover:bg-primary transition-colors"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
