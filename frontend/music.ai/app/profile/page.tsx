'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function UserProfile() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-white font-display min-h-screen relative">
      {/* Background Gradient */}
      <div className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_top_right,#361154_0%,#120a1a_50%,#000000_100%)] bg-attachment-fixed pointer-events-none"></div>

      <div className="flex h-screen overflow-hidden relative z-10">
        {/* Sidebar Navigation */}
        <aside className="w-72 glass-panel m-4 rounded-xl flex flex-col justify-between p-6 border border-white/10 overflow-y-auto">
          <div className="flex flex-col gap-8">
            {/* User Profile Mini */}
            <div className="flex items-center gap-4">
              <div className="size-12 rounded-full overflow-hidden border-2 border-primary relative">
                <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPEny8FiQnRnoWPAiSZbI6fXk2XmIIVB39hGHsSp8ZpdpFpwxFxbqV-a3KfoDOsNVY8mNM3M5IfrKQyBCVhP-SM9UsHQtl2n-qitgsS9xpnyoHHXdl0A16x54LtaWN256kVq9H7Ht_Hr_v1c3vNp_lnekWydm6SThpXT3fHv40XZRnNMzEA5j8FUyWy887WQh_GzxE3EUflxx9quYtC3rRCrbEeoHwqzzP1WzCusRDmf5LKSlGsnEp2U4qOOqHj7kBxgPKQ6l31g" 
                  alt="Alex Rivers"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Alex Rivers</h3>
                <p className="text-xs text-slate-400">Premium Explorer</p>
              </div>
            </div>
            
            {/* Navigation Menu */}
            <nav className="flex flex-col gap-2">
              <Link className="flex items-center gap-3 px-4 py-3 rounded-full hover:bg-white/5 transition-colors group text-slate-400" href="/">
                <span className="material-symbols-outlined group-hover:text-primary">home</span>
                <span className="text-sm font-medium group-hover:text-white">Home</span>
              </Link>
              <Link className="flex items-center gap-3 px-4 py-3 rounded-full hover:bg-white/5 transition-colors group text-slate-400" href="/search">
                <span className="material-symbols-outlined group-hover:text-primary">search</span>
                <span className="text-sm font-medium group-hover:text-white">Search</span>
              </Link>
              <Link className="flex items-center gap-3 px-4 py-3 rounded-full bg-primary/20 text-primary border border-primary/20" href="/profile">
                <span className="material-symbols-outlined fill-1">library_music</span>
                <span className="text-sm font-semibold">Your Library</span>
              </Link>
              <Link className="flex items-center gap-3 px-4 py-3 rounded-full hover:bg-white/5 transition-colors group text-slate-400" href="/lyrics">
                <span className="material-symbols-outlined group-hover:text-primary">lyrics</span>
                <span className="text-sm font-medium group-hover:text-white">Lyrics</span>
              </Link>
              <div className="h-px bg-white/10 my-4"></div>
              <Link className="flex items-center gap-3 px-4 py-3 rounded-full hover:bg-white/5 transition-colors group text-slate-400" href="/playlist">
                <span className="material-symbols-outlined group-hover:text-primary">add_box</span>
                <span className="text-sm font-medium group-hover:text-white">Create Playlist</span>
              </Link>
            </nav>
          </div>
          
          {/* Upgrade Section */}
          <div className="bg-primary p-6 rounded-xl flex flex-col gap-4 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 size-24 bg-white/20 rounded-full blur-2xl group-hover:bg-white/30 transition-all"></div>
            <p className="text-sm font-bold relative z-10 text-white">Get 3 months of Premium for free.</p>
            <button className="w-full bg-white text-primary font-bold py-2 rounded-full text-sm relative z-10 shadow-lg active:scale-95 transition-transform">Upgrade Now</button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar p-8">
          {/* Header Profile Section */}
          <section className="flex flex-col md:flex-row items-end gap-8 mb-12">
            <div className="size-48 rounded-full shadow-2xl overflow-hidden border-4 border-white/10 shrink-0 relative">
              <Image 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSgraem_Pu_2KKsdQNOyHlEH8KxNPZCrEcJ-L6-hEGs4b_raN89YOj4HSKLc4bnXQHsFYtcyU37VFcVXABQbCwrsUu_tw4y1obfT_F4OxuCAKG2r0KK-8ejMQacdsrNzkxgSDxX27iPJZF-gqEr-I2OEs2ugcOu_Z7wAtMiOG4rChKIn66-vb2Pjjt6vNRMqLlhn3m_mXb1AzLTf142Z-lpfb2jM0JrFV5lT2bpdwaVVVNCi3XvIfYe_4ii5sc6Kl3fT-9Bb6XBg" 
                alt="Alex Rivers"
                width={192}
                height={192}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 flex flex-col gap-4">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Verified Artist Profile</span>
              <h1 className="text-7xl font-bold tracking-tighter text-white">Alex Rivers</h1>
              <div className="flex items-center gap-6 text-slate-400 font-medium">
                <span className="flex items-center gap-1 hover:text-white cursor-pointer"><b className="text-white">1,248</b> Followers</span>
                <span className="flex items-center gap-1 hover:text-white cursor-pointer"><b className="text-white">562</b> Following</span>
                <span>•</span>
                <span>24 Public Playlists</span>
              </div>
            </div>
            <div className="flex gap-4 mb-4">
              <button className="px-8 py-3 rounded-full font-bold flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 transition-all text-white">
                <span className="material-symbols-outlined text-lg">edit</span>
                Edit Profile
              </button>
              <button className="bg-primary hover:bg-primary/90 px-4 py-3 rounded-full flex items-center justify-center text-white transition-colors">
                <span className="material-symbols-outlined">more_horiz</span>
              </button>
            </div>
          </section>

          {/* Main Grid Sections */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2 space-y-12">
              <section>
                <div className="flex justify-between items-end mb-6">
                  <h2 className="text-2xl font-bold text-white">Recently Played Artists</h2>
                  <Link className="text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-primary transition-colors" href="#">View All</Link>
                </div>
                <div className="flex gap-6 overflow-x-auto custom-scrollbar pb-4 text-white">
                  {[
                    { name: "Echo Park", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSpMlXdi8tRlDt5J_tz7Op7gCqsSfODbLBUsqjAuV0lHyp21cCVNipQ1i6SsBPWAOpw75E_UrpEK2Ov7wBXQJ7A81SM8S6tRRRNv7j_jXCpbbrgUwELn27WRMmTSoh4KAlzKQP5MSwBqV6SzaUz-s8cfYh2SczzQ1ucXHKv5b0R-q3QrnADZHYEM6B-tYW9l2-mJNUl8oi_O5C1iY5GOT94jw4-jl-ns0IeF3oCn8Tp3fvZTn1ZteUDnt8tpaPOJhrPk5A-0r8sQ" },
                    { name: "Luna Sol", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTrxcEvClx9jYBWNi4blo_rnYc1JjlVOG9WzjhYWhiIll62A9l-crDwjfXoWkzR3QV3RwjrZNsWLMrmAG_7OtN7BX9AHDCfVhzCC-p672fccmwRXTc0p_GtH_BlpyND_o447xR6NeD3-DdamFP_2Le54h5jHGnBxPenniFmbR0JFcjlAyl0SZhyHT2HQqTlASzP45mglXkN2ebttcmEXWxK2IugoO6_7DXfBuG4roHVgubZBeFyhp88r5eZicJ2i47U7pVkuEu8A" },
                    { name: "The Glitch", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuATwpd19w9Sk9m3bVuQGfkzRJyFMc7M2dEsG-pibJEAOz5UpiCxHbGo8kfTCkEpsnPDmUIoVBPjU_Hk5vEgZSFhdHwMu8AMWzPjfKhjssEh_ee56lc4XqMwEyjrgyHXrefk21lApidAqR6U7k6G6048cqx2TsoeG8T2SU5glnUYlsu2RECwr3ZRUIV4OXhuI15lxk7NKjqkdF2iiH3GBizeEVJMUmN2WKBRLK-q4J2j_gYP0l-iPQ2nKUCsJS1h_L1LclgHTV8evA" },
                  ].map((artist, i) => (
                    <div key={i} className="flex flex-col items-center gap-3 shrink-0 group cursor-pointer transition-transform hover:scale-105">
                      <div className="size-28 rounded-full overflow-hidden border-2 border-transparent group-hover:border-primary transition-all duration-300 relative">
                        <Image src={artist.img} alt={artist.name} width={112} height={112} className="w-full h-full object-cover" />
                      </div>
                      <span className="text-sm font-semibold group-hover:text-primary transition-colors">{artist.name}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex justify-between items-end mb-6">
                  <h2 className="text-2xl font-bold text-white">Public Playlists</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { name: "Midnight Vibes", stats: "48 Songs • 3.2k Likes", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB7cnCvizNAybyMTo1XLFBJgc5vqRAb4ALdr-FHndKP8L-0WeVlr96tIwX9AeRqqr_zB7FzWup8ULCoV0B-H3aUt2Q1a-pNspoYg_guZq768kPDF_RywASjI5xuY4aGGfqXUy9Hy7p2QwN3NjXn8ZyqP0fL2_lQBI702CyDAbkyrSbHhpUSuxarNg-X-BeY45-wV4Dlje-81TqK_uMao42kb9ULy28CyQzjzwiswhP5DX3_al0fRypafRVW9emrh4VEGgJQS-QiWw" },
                    { name: "Coding Focus", stats: "124 Songs • 1.1k Likes", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9aQcVgyI_oDtAUlLPdfosxfeCpV2JYbmN8u_pMldbnmPOdxSl7t9HPR5O-9oWl4XoTN3kMDOCpzD3yzgxEsCXq1sO0RrIncKUW_1NVcN3MNw1wT5AdC9AP_h_TUXs4Ah-rCjRwSDsJHZyfs84G3rKHaOp_lsut99c0rRwa6a1i1KVog6WStSiz5iwJ-h_Ts5NacOAFtPamTXL8f6jl6d32GvQs4anA19cCyyjW0Mh8DbS4wOIXnYFV96g-StDU4D1JY_KHwCVtQ" },
                  ].map((pl, i) => (
                    <div key={i} className="glass-panel p-4 rounded-xl hover:bg-white/10 transition-all duration-300 group cursor-pointer border border-white/5">
                      <div className="relative aspect-square rounded-lg overflow-hidden mb-4 shadow-lg">
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <button className="bg-primary size-12 rounded-full flex items-center justify-center shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                            <span className="material-symbols-outlined fill-1 text-white">play_arrow</span>
                          </button>
                        </div>
                        <Image className="w-full h-full object-cover" src={pl.img} alt={pl.name} width={300} height={300} />
                      </div>
                      <h3 className="font-bold truncate text-white">{pl.name}</h3>
                      <p className="text-xs text-slate-500">{pl.stats}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <aside>
              <div className="glass-panel rounded-xl p-6 h-full border border-white/10">
                <div className="flex justify-between items-end mb-8">
                  <h2 className="text-xl font-bold text-white">Top Tracks</h2>
                </div>
                <div className="flex flex-col gap-2">
                  {[
                    { title: "Starlight Echoes", artist: "Echo Park", time: "3:45", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfwqeSVAwUnw4rZYpgD-gJiKLAEiT5i21_FLi5ujZRjYXdpanRg_USi9RTwPVEaXSmxunW3bIN0tx4gvMV688sBBY087DlEJ8VH1_w__og7WUNCHBSlxM5xjvkrA9FaeZoIz94PahJGW3NfjebHQqahs-qqoyiiuaknMNVzhSKsp4Vt1W50WdLQG5iBiiwxFtU7iOgd_vEU0jSKhl-YIww_a2WG5NA9kSmYpdJMANa0U5tLNtLKCw_qeEGnkP7CgjNbcqaz81KgA" },
                    { title: "Digital Soul", artist: "The Glitch", time: "4:12", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4O3o-LyoMrd1n4L2IgJxPl5QCyU6G7M1Mt7bIAD4d85Cuxiwmec8cgkPIxa42q2h3k6aR3o7TWD2l9ckHTCR5yvoClErHs3R1nMXFCPQRt0GI_UxJ6SrWDbI6Ev5fNqcTFo01biNkjRnASIsfzB3pTopF6FwsQm0ZmMNVhSor8l2IPUOVyPTdNZCZ2vx0yVpn4eIHOld15-GB8CBpEnl4CfKo-nTaMu1VvtXHhbFhVaOY6-JuKUdTj8efPXhTgxTt8Gg4fiq6iQ" },
                  ].map((track, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 rounded-lg group cursor-pointer transition-colors hover:bg-white/5 border border-transparent hover:border-white/5">
                      <div className="size-10 rounded overflow-hidden shrink-0 relative">
                        <Image src={track.img} alt={track.title} width={40} height={40} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <h4 className="text-sm font-bold truncate group-hover:text-primary text-white transition-colors">{track.title}</h4>
                        <p className="text-xs text-slate-500">{track.artist}</p>
                      </div>
                      <span className="text-xs text-slate-500">{track.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
          <div className="h-32"></div>
        </main>
      </div>

      {/* Floating Player Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl glass-panel rounded-full p-4 flex items-center justify-between px-8 shadow-2xl z-50 border border-white/20">
        <div className="flex items-center gap-4 w-1/4">
          <div className="size-12 rounded-lg overflow-hidden relative shrink-0">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUCET8HbeQSY3b7-m8XWgfZzf2AHRBfcRo0FdK3sAgC2PtlbAyvLgljl2ZQuF4BCtTKadWKfiSECN6dA3f5IMHJU7EPlm8veXKEAo4UFYsVE-RbfLCqcrUvM8HqwHc428NYWAZW3zTFwMPy1E9rP8IA8oA6pM_U8EhM080oA4NaN9TEUVRjOTIK5qP5Swet0a3CbxtrokWx_a3Un3j4_QvA8hIDFAhfb2c_0gRpvf7xYzKFpjOvGYil1EBuum4XRSHNZiUheU_9A" 
              alt="Current Song"
              width={48}
              height={48}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hidden md:block">
            <h4 className="text-sm font-bold text-white">Starlight Echoes</h4>
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-slate-400">Echo Park</span>
              <span className="material-symbols-outlined text-primary text-[10px] fill-1">verified</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-center gap-2 flex-1">
          <div className="flex items-center gap-6">
            <span className="material-symbols-outlined text-slate-400 hover:text-white cursor-pointer transition-colors">shuffle</span>
            <span className="material-symbols-outlined text-white hover:text-primary cursor-pointer transition-colors">skip_previous</span>
            <button className="bg-white text-black size-10 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <span className="material-symbols-outlined fill-1">play_arrow</span>
            </button>
            <span className="material-symbols-outlined text-white hover:text-primary cursor-pointer transition-colors">skip_next</span>
            <span className="material-symbols-outlined text-slate-400 hover:text-white cursor-pointer transition-colors">repeat</span>
          </div>
          <div className="flex items-center gap-3 w-full max-w-md">
            <span className="text-[10px] text-slate-400">1:24</span>
            <div className="h-1 flex-1 bg-white/10 rounded-full relative group cursor-pointer">
              <div className="absolute inset-y-0 left-0 w-[40%] bg-primary rounded-full group">
                <div className="absolute -right-1.5 -top-1 size-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_10px_#7f13ec]"></div>
              </div>
            </div>
            <span className="text-[10px] text-slate-400">3:45</span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-4 w-1/4">
          <Link href="/lyrics" className="material-symbols-outlined text-slate-400 hover:text-white cursor-pointer">lyrics</Link>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-slate-400">volume_up</span>
            <div className="w-24 h-1 bg-white/10 rounded-full">
              <div className="h-full w-2/3 bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx global>{`
        .glass-panel {
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
