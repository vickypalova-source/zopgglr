
import React from 'react';

interface ImageDisplayProps {
  isLoading: boolean;
  imageBase64: string;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({ isLoading, imageBase64 }) => {
  return (
    <div className="w-full aspect-square bg-slate-800 rounded-2xl shadow-2xl overflow-hidden flex items-center justify-center">
      {isLoading ? (
        <div className="w-full h-full bg-slate-700 animate-pulse"></div>
      ) : (
        <img
          src={`data:image/png;base64,${imageBase64}`}
          alt="An animal to guess"
          className="w-full h-full object-cover transition-opacity duration-500 opacity-0 animate-fade-in"
          style={{ animationFillMode: 'forwards' }}
        />
      )}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default ImageDisplay;
