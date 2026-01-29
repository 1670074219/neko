import React, { useState } from 'react';
import { MOCK_POSTS } from './constants';
import { ViewState } from './types';
import PostCard from './components/PostCard';
import PostView from './components/PostView';
import NekoAssistant from './components/NekoAssistant';
import { Cat, Search, Bell, Github, Twitter, Heart, Sparkles, Zap, Star, Menu } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.HOME);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const handlePostClick = (id: string) => {
    setSelectedPostId(id);
    setView(ViewState.POST);
  };

  const handleBack = () => {
    setSelectedPostId(null);
    setView(ViewState.HOME);
  };

  const currentPost = MOCK_POSTS.find(p => p.id === selectedPostId);

  return (
    <div className="min-h-screen flex flex-col font-sans text-ink">
      
      {/* Navbar: Rigid box with thick border */}
      <nav className="sticky top-0 z-40 bg-white border-b-4 border-ink px-4 py-3">
        <div className="container mx-auto flex items-center justify-between">
          <div 
            className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={handleBack}
          >
            <div className="w-10 h-10 bg-neko-500 text-white border-2 border-ink flex items-center justify-center shadow-comic-sm">
              <Cat size={24} strokeWidth={2.5} />
            </div>
            <span className="text-2xl font-black italic tracking-tighter text-ink">
              NekoSpace<span className="text-neko-500">.</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-sm font-bold">
            {[
              { label: 'HOME', active: view === ViewState.HOME, action: () => setView(ViewState.HOME) },
              { label: 'BLOG', active: false },
              { label: 'PROJECTS', active: false },
              { label: 'ME', active: false }
            ].map((item) => (
               <button 
                  key={item.label}
                  onClick={item.action}
                  className={`
                    px-4 py-2 border-2 transition-all shadow-comic-sm active:translate-y-0.5 active:shadow-none
                    ${item.active 
                      ? 'bg-neko-400 text-white border-ink' 
                      : 'bg-white text-ink border-ink hover:bg-neko-100'}
                  `}
               >
                 {item.label}
               </button>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            <button className="w-10 h-10 flex items-center justify-center bg-white border-2 border-ink text-ink hover:bg-neko-100 transition-all shadow-comic-sm active:translate-y-0.5 active:shadow-none">
              <Search size={20} strokeWidth={3} />
            </button>
            <button className="md:hidden w-10 h-10 flex items-center justify-center bg-black text-white border-2 border-ink transition-all shadow-comic-sm">
               <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow relative">
        {view === ViewState.HOME && (
          <div className="animate-fade-in relative z-10">
             
             {/* Hero Section: Grid Paper Background + Manga Panel Layout */}
            <section className="bg-grid-pattern border-b-4 border-ink relative overflow-hidden">
              <div className="container mx-auto px-4 py-20 relative z-10">
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto p-8 bg-white border-4 border-ink shadow-comic-lg rotate-1">
                  
                  <div className="absolute -top-6 -left-6 text-neko-400 animate-wiggle">
                     <Sparkles size={48} strokeWidth={2} />
                  </div>
                  <div className="absolute -bottom-8 -right-8 text-yellow-400 animate-bounce-slow">
                     <Star size={56} fill="currentColor" stroke="black" strokeWidth={2} />
                  </div>

                  <span className="inline-block px-3 py-1 bg-ink text-white text-xs font-black tracking-widest uppercase mb-4 -rotate-2">
                     Welcome to the 2D World
                  </span>

                  <h1 className="text-5xl md:text-7xl font-black text-ink mb-6 leading-none tracking-tight">
                    CODE <span className="text-neko-500">x</span> NAPS <br/>
                    <span className="text-stroke text-white drop-shadow-[2px_2px_0_#000]">LIFESTYLE</span>
                  </h1>

                  <p className="text-lg font-bold text-gray-600 max-w-lg mx-auto mb-8 border-l-4 border-neko-400 pl-4 text-left bg-neko-50 p-2">
                    "I build web apps and sleep in sunbeams. Sometimes both at the same time." 
                    <br/><span className="text-xs text-neko-500 uppercase mt-2 block">— Neko-chan</span>
                  </p>

                  <div className="flex gap-4">
                    <button className="px-8 py-3 bg-neko-500 text-white font-black border-2 border-ink shadow-comic hover:shadow-comic-hover hover:-translate-y-1 transition-all uppercase flex items-center gap-2">
                      <Zap size={20} strokeWidth={3} /> Read Blog
                    </button>
                    <button className="px-8 py-3 bg-white text-ink font-black border-2 border-ink shadow-comic hover:shadow-comic-hover hover:-translate-y-1 transition-all uppercase">
                      Profile
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Posts Grid */}
            <section className="container mx-auto px-4 py-16">
              <div className="flex items-center justify-between mb-10 bg-white border-2 border-ink p-4 shadow-comic-sm">
                <h2 className="text-2xl font-black uppercase flex items-center gap-2">
                  <span className="bg-ink text-white px-2 py-1 transform -rotate-3 text-lg">NEW</span>
                  Latest Posts
                </h2>
                <div className="hidden md:flex gap-2">
                   {['ALL', 'CODE', 'LIFE'].map((filter, idx) => (
                     <button 
                      key={filter} 
                      className={`
                        px-3 py-1 font-bold text-xs border-2 border-ink transition-all
                        ${idx === 0 ? 'bg-neko-400 text-white shadow-comic-sm' : 'bg-white hover:bg-gray-100'}
                      `}
                     >
                       {filter}
                     </button>
                   ))}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {MOCK_POSTS.map(post => (
                  <PostCard 
                    key={post.id} 
                    post={post} 
                    onClick={handlePostClick} 
                  />
                ))}
              </div>
            </section>
          </div>
        )}

        {view === ViewState.POST && currentPost && (
          <div className="relative z-10 py-8">
            <PostView 
              post={currentPost} 
              onBack={handleBack} 
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t-4 border-ink py-12 relative">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col items-center md:items-start">
              <h3 className="text-2xl font-black text-ink mb-1 flex items-center gap-2">
                <Cat size={24} /> NEKOSPACE
              </h3>
              <p className="font-bold text-xs bg-black text-white px-2 py-1 inline-block transform rotate-1">
                MADE WITH GEMINI & REACT
              </p>
            </div>
            
            <div className="flex gap-4">
               {[Github, Twitter, Cat].map((Icon, i) => (
                 <a key={i} href="#" className="w-12 h-12 bg-white border-2 border-ink flex items-center justify-center hover:bg-neko-400 hover:text-white transition-all shadow-comic hover:shadow-comic-lg hover:-translate-y-1">
                   <Icon size={24} strokeWidth={2.5} />
                 </a>
               ))}
            </div>
          </div>
          <div className="mt-12 text-center border-t-2 border-ink border-dashed pt-8">
             <p className="text-xs font-bold uppercase tracking-widest text-gray-500">© 2023 NekoSpace. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* The AI Assistant */}
      <NekoAssistant />
      
    </div>
  );
};

export default App;