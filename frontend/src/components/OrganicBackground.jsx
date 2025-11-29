import React from 'react';

const OrganicBackground = () => {
  return (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
      <div 
        className="absolute w-[50vw] h-[50vw] max-w-[500px] max-h-[500px] -top-[10%] -left-[10%] bg-blob-1 rounded-full opacity-40 filter blur-3xl animate-blob" 
      />
      <div 
        className="absolute w-[45vw] h-[45vw] max-w-[400px] max-h-[400px] -bottom-[15%] -right-[10%] bg-blob-2 rounded-full opacity-30 filter blur-3xl animate-blob animation-delay-2000" 
      />
      <div 
        className="absolute w-[40vw] h-[40vw] max-w-[350px] max-h-[350px] bottom-[5%] left-[20%] bg-blob-3 rounded-full opacity-30 filter blur-3xl animate-blob animation-delay-4000" 
      />
    </div>
  );
};

export default OrganicBackground;
