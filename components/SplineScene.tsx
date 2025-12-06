import React from 'react';

export const SplineScene: React.FC = () => {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
      {/* 
        IFRAME CONTAINER
        1. z-index: 0 puts it on top of body bg but behind content (z-10).
        2. pointer-events-none makes it "invisible" to clicks/scrolls.
      */}
      <div className="absolute inset-0 w-full h-full bg-[#050507]">
        <iframe 
          src='https://my.spline.design/chips-R6G5E4Wt2xGMy1ZjkNaFiNt2/' 
          frameBorder='0' 
          width='100%' 
          height='100%' 
          className="w-full h-full block opacity-100 will-change-transform" // Full opacity, hardware accelerated
          style={{ pointerEvents: 'none' }}
          title="Nexus 3D Environment"
        />
      </div>

      {/* 
         SAFETY LAYER 
         This transparent div sits on top of the iframe but below the content.
      */}
      <div className="absolute inset-0 z-[1]" />
      
      {/* Visual Overlays - Gradient Fade to blend iframe edges */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030305] via-transparent to-[#030305]/20 z-[2]" />
      
      {/* Hide Spline Logo - AGGRESSIVE BLOCKER */}
      {/* We use a large solid color block to cover the bottom right corner completely */}
      <div className="absolute bottom-0 right-0 w-[400px] h-32 bg-[#030305] z-[50] translate-y-12 translate-x-12 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[300px] h-24 bg-[#030305] z-[51]" />
    </div>
  );
};