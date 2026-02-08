import Link from 'next/link';
import Image from 'next/image';

export default function PlaylistCreator() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen relative flex items-center justify-center p-4">
      {/* Blurred Background App Content Mockup */}
      <div className="fixed inset-0 z-0 overflow-hidden flex flex-col blur-2xl opacity-40 scale-105">
        <div className="px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-240 flex-1">
            <header className="flex items-center justify-between border-b border-solid border-b-[#362348] px-10 py-3">
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-4 text-white">
                  <div className="size-4">
                    <span className="material-symbols-outlined">graphic_eq</span>
                  </div>
                  <h2 className="text-white text-lg font-bold">Melodify</h2>
                </div>
              </div>
            </header>
            <div className="grid grid-cols-4 gap-6 p-10">
              <div className="h-40 bg-primary/20 rounded-lg"></div>
              <div className="h-40 bg-primary/20 rounded-lg"></div>
              <div className="h-40 bg-primary/20 rounded-lg"></div>
              <div className="h-40 bg-primary/20 rounded-lg"></div>
              <div className="h-40 bg-primary/20 rounded-lg"></div>
              <div className="h-40 bg-primary/20 rounded-lg"></div>
              <div className="h-40 bg-primary/20 rounded-lg"></div>
              <div className="h-40 bg-primary/20 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Modal Container (styled as a centered card) */}
      <div className="relative z-50 glass w-full max-w-200 max-h-[90vh] rounded-xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300 shadow-2xl border border-white/10">
        {/* Modal Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
          <h2 className="text-white text-2xl font-bold tracking-tight">Create New Playlist</h2>
          <Link href="/" className="text-slate-400 hover:text-white transition-colors">
            <span className="material-symbols-outlined">close</span>
          </Link>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          {/* Metadata Section */}
          <div className="flex flex-col md:flex-row gap-8 mb-8">
            {/* Cover Upload Area */}
            <div className="w-full md:w-48 flex flex-col gap-3">
              <div className="relative group aspect-square w-full bg-white/5 border-2 border-dashed border-white/10 rounded-lg flex flex-col items-center justify-center cursor-pointer overflow-hidden hover:border-primary/50 transition-all">
                <div className="flex flex-col items-center gap-2 text-slate-400 group-hover:text-primary">
                  <span className="material-symbols-outlined text-4xl">add_a_photo</span>
                  <span className="text-xs font-medium uppercase tracking-wider">Upload Cover</span>
                </div>
              </div>
              <button className="w-full py-2 px-4 bg-white/10 text-white text-sm font-semibold rounded-lg hover:bg-white/20 transition-all">
                Choose Image
              </button>
            </div>

            {/* Input Fields */}
            <div className="flex-1 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-white text-sm font-medium">Playlist Name</label>
                <input 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" 
                  placeholder="My Awesome Playlist" 
                  type="text"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between">
                  <label className="text-white text-sm font-medium">Description</label>
                  <span className="text-slate-500 text-xs">Optional</span>
                </div>
                <textarea 
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none" 
                  placeholder="Give your playlist a mood..." 
                  rows={4}
                ></textarea>
              </div>
            </div>
          </div>

          {/* Search & Add Section */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-white text-lg font-semibold">Search & Add Tracks</h3>
            </div>
            {/* Search Bar */}
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
              <input 
                className="w-full bg-white/5 border-none rounded-lg py-3 pl-11 pr-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary/50 transition-all" 
                placeholder="Search for artists, songs, or albums" 
                type="text"
              />
            </div>

            {/* Recommended Tracks List */}
            <div className="flex flex-col gap-1 mt-2">
              <p className="text-slate-500 text-xs font-semibold uppercase tracking-widest mb-2 px-1">Suggested for you</p>
              
              {[
                { title: "Midnight City", artist: "M83 • Hurry Up, We're Dreaming", time: "4:03", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrGTon0lXw8ubLQESXlU67fxSI4VY6ZjpNkp05k_F8m1iIZ6ITig3KDdQF1bL65CI9_U-j-YapoAb3NGFGrslAhZc9cYgzxNlxntut_o7fNTOwyw9ostdBPLv59xuLh1RMh2g6rKBdoIxJGQ1Wi6MyAnhpOF8MfT-OODFb7pC9ytBppyi8AW38lkUVkID9HZ4LEqZ0lAcyxEMYoist51lW_wGuitdHaej_FMVHCy57Av_4BzERQz4DqstHE1ssdSrnkz2b3imK2g" },
                { title: "Levitating", artist: "Dua Lipa • Future Nostalgia", time: "3:23", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEd-up7dGmV1c4D0Snzkp2E9GVamyWWGtaQHmLq4rBBEscp_nOmbsBchylcKQTyycScqxq8f4D8bQraUIux4uwZPq2NxxvgE3uvCbvKpvybAu3gyMUznNdlx_UzwNFgBF74RbQ6wNtpWSYTbA71mBh3fsTXsfWm4Sr2k27TpuJPpAAFsaZZbfAeMWO9JC-QosM79EOZ8Co-AJJPvf3cd310cqtI6EnYbvu26FluPtyiC73sniifwGOrLbZZdGNqL3_gahZ5nKImQ" },
              ].map((track, i) => (
                <div key={i} className="flex items-center gap-4 p-2 rounded-lg hover:bg-white/5 group transition-colors">
                  <Image className="w-10 h-10 rounded object-cover" src={track.img} alt={track.title} width={40} height={40} />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white text-sm font-medium truncate">{track.title}</h4>
                    <p className="text-slate-500 text-xs truncate">{track.artist}</p>
                  </div>
                  <div className="text-slate-500 text-xs font-medium mr-4">{track.time}</div>
                  <button className="w-8 h-8 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
                    <span className="material-symbols-outlined text-xl">add</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-white/5 flex items-center justify-end gap-4 bg-white/5">
          <Link href="/" className="px-6 py-2.5 text-white font-medium hover:text-primary transition-colors">
            Cancel
          </Link>
          <button className="px-8 py-2.5 bg-primary text-white font-bold rounded-lg shadow-lg shadow-primary/20 hover:bg-primary/80 hover:-translate-y-0.5 transition-all">
            Save Playlist
          </button>
        </div>
      </div>
    </div>
  );
}
