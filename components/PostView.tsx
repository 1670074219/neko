import React, { useEffect } from 'react';
import { BlogPost } from '../types';
import { ArrowLeft, Calendar, Clock, Tag, Share2, Heart } from 'lucide-react';

interface PostViewProps {
  post: BlogPost;
  onBack: () => void;
}

const PostView: React.FC<PostViewProps> = ({ post, onBack }) => {
  
  // Scroll to top when mounting
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <article className="max-w-4xl mx-auto px-4 animate-fade-in">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center font-bold bg-white text-ink px-4 py-2 border-2 border-ink shadow-comic hover:shadow-comic-hover hover:-translate-y-0.5 transition-all"
      >
        <div className="mr-2">
            <ArrowLeft size={20} strokeWidth={3} />
        </div>
        <span className="uppercase tracking-wider text-sm">Return</span>
      </button>

      {/* Main Content Card - Look like a manga page */}
      <div className="bg-white border-4 border-ink shadow-comic-lg p-0 overflow-hidden">
        
        {/* Header Section */}
        <header className="p-8 md:p-12 text-center border-b-4 border-ink bg-grid-pattern">
            <div className="flex justify-center gap-2 mb-6">
            {post.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-white border-2 border-ink text-ink text-xs font-black uppercase shadow-comic-sm">
                #{tag}
                </span>
            ))}
            </div>
            
            <h1 className="text-3xl md:text-6xl font-black text-ink mb-6 leading-tight uppercase tracking-tight">
            {post.title}
            </h1>
            
            <div className="flex items-center justify-center gap-6 font-bold text-sm">
                <div className="flex items-center bg-neko-50 px-3 py-1 border-2 border-ink rounded-lg shadow-comic-sm">
                    <Calendar size={16} className="mr-2" strokeWidth={2.5} />
                    {post.date}
                </div>
                <div className="flex items-center bg-neko-50 px-3 py-1 border-2 border-ink rounded-lg shadow-comic-sm">
                    <Clock size={16} className="mr-2" strokeWidth={2.5} />
                    {post.readTime}
                </div>
            </div>
        </header>

        {/* Hero Image */}
        <div className="w-full h-80 md:h-[500px] border-b-4 border-ink overflow-hidden relative group">
            <img 
            src={post.coverImage} 
            alt={post.title} 
            className="w-full h-full object-cover"
            />
            {/* Screentone Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.2)_1px,transparent_1px)] bg-[length:4px_4px] opacity-20 pointer-events-none"></div>
            
            <div className="absolute bottom-6 right-6 flex gap-3">
                <button className="bg-white text-neko-500 p-3 border-2 border-ink shadow-comic hover:shadow-comic-hover hover:-translate-y-1 transition-all">
                    <Heart size={24} fill="currentColor" stroke="black" strokeWidth={2} />
                </button>
            </div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-16 prose prose-lg prose-pink max-w-none font-medium">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>

        {/* Author Footer */}
        <div className="bg-neko-50 border-t-4 border-ink p-8 flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-white border-2 border-ink overflow-hidden shadow-comic p-1">
                <img src="https://api.dicebear.com/9.x/avataaars/svg?seed=NekoChan&eyebrows=defaultNatural&eyes=happy&mouth=smile&top=longHairStraight&hairColor=pink" alt="Author" className="w-full h-full object-cover border border-gray-200" />
            </div>
            <div className="text-center md:text-left flex-grow">
                <h4 className="font-black text-xl uppercase mb-1">Written by Neko-chan</h4>
                <p className="text-sm font-bold text-gray-600">Catgirl Developer • Nap Enthusiast • Fish Connoisseur</p>
            </div>
            <button className="px-6 py-3 bg-white text-ink font-black border-2 border-ink shadow-comic hover:shadow-comic-hover hover:-translate-y-1 transition-all uppercase">
                Share Post
            </button>
        </div>

      </div>
    </article>
  );
};

export default PostView;