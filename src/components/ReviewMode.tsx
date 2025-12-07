import React from 'react';

const ReviewMode: React.FC = () => {
    return (
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-6 py-3 rounded-full flex items-center gap-4 border border-white/20 backdrop-blur-md">
            <button className="hover:text-blue-400 transition">
                ⏮
            </button>
            <button className="bg-white text-black rounded-full w-10 h-10 flex items-center justify-center font-bold hover:scale-105 transition">
                ▶
            </button>
            <button className="hover:text-blue-400 transition">
                ⏭
            </button>
            <div className="text-sm font-mono text-gray-400">
                00:00 / 05:30
            </div>
        </div>
    );
};

export default ReviewMode;
