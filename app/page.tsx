"use client";
import React, { useEffect, useRef } from 'react';
import 'universalviewer/dist/esm/index.css'; // Import the default UV styles

// Disable Server-Side Rendering for the Universal Viewer
const UVComponent = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const loadUV = async () => {
      // Dynamically import UV on the client side only
      const uvModule = await import('universalviewer');
      
      if (containerRef.current && uvModule.init) {
        uvModule.init(containerRef.current, {
          manifest: 'https://wellcomelibrary.org/iiif/b18035723/manifest', // Replace with your IIIF manifest
          // Additional UV configuration options go here
        });
      }
    };

    loadUV();
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="uv" 
      style={{ width: '100%', height: '100vh' }} 
    />
  );
};

export default UVComponent;
