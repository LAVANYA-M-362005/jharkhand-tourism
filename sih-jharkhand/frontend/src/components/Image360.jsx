import React, { useEffect, useRef } from 'react';
import PANOLENS from 'panolens';

export default function Image360({ url }) {
  const containerRef = useRef();
  useEffect(() => {
    if (!containerRef.current) return;
    const viewer = new PANOLENS.Viewer({ container: containerRef.current });
    const panorama = new PANOLENS.ImagePanorama(url || 'https://cdn.panellium.com/assets/360.jpg');
    viewer.add(panorama);
    return () => viewer.dispose();
  }, [url]);
  return <div ref={containerRef} style={{ height: 360, borderRadius:8, overflow:'hidden' }} />;
}
