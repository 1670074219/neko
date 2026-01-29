import React from 'react';
import { BlogPost } from '../types';
import { Calendar, Clock, ChevronRight, Hash } from 'lucide-react';

interface PostCardProps {
  post: BlogPost;
  onClick: (id: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onClick }) => {
  return (
    <div 
      className="group relative bg-white border-2 border-ink shadow-comic hover:shadow-comic-hover hover:-translate-y-1 hover:-translate-x-1 transition-all duration-200 cursor-pointer flex flex-col h-full rounded-xl overflow-hidden"
      onClick={() => onClick(post.id)}
    >
      {/* Image Section with Half-tone overlay effect */}
      <div className="relative h-48 overflow-hidden border-b-2 border-ink bg-neko-100">
        <img 
          src={post.coverImage} 
          alt={post.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-30 pointer-events-none"></div>
        
        {/* Floating Tag */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
             <span className="px-3 py-1 bg-white border-2 border-ink text-ink text-xs font-black uppercase tracking-wider shadow-comic-sm">
               {post.tags[0]}
             </span>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow bg-white relative">
        <div className="flex items-center text-xs font-bold text-gray-500 mb-3 space-x-3 uppercase tracking-tight">
          <div className="flex items-center bg-gray-100 px-2 py-1 rounded border border-ink">
            <Calendar size={12} className="mr-1" />
            {post.date}
          </div>
          <div className="flex items-center bg-gray-100 px-2 py-1 rounded border border-ink">
            <Clock size={12} className="mr-1" />
            {post.readTime}
          </div>
        </div>
        
        <h3 className="text-xl font-black text-ink mb-3 group-hover:text-neko-600 transition-colors line-clamp-2 leading-tight">
          {post.title}
        </h3>
        
        <p className="text-gray-600 text-sm font-medium leading-relaxed mb-6 line-clamp-3 flex-grow">
          {post.excerpt}
        </p>
        
        <div className="mt-auto flex items-center justify-between">
           <div className="flex gap-1">
             {post.tags.slice(1).map(tag => (
               <span key={tag} className="text-xs font-bold text-neko-500 bg-neko-50 px-1.5 py-0.5 border border-neko-200 rounded-md">#{tag}</span>
             ))}
           </div>
           <button className="bg-ink text-white p-2 rounded-lg group-hover:bg-neko-500 transition-colors shadow-comic-sm active:translate-y-0.5 active:shadow-none border border-transparent">
             <ChevronRight size={18} strokeWidth={3} />
           </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;