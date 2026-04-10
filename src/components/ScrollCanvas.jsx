import React, { useRef, useEffect, useState } from "react";
import { imageManifest } from "../imageManifest";

const ScrollCanvas = ({ scrollProgress }) => {
  const canvasRef = useRef(null);
  const requestRef = useRef();
  const [images, setImages] = useState([]);
  const [smothScrol, setSmothScrol] = useState(0);

  useEffect(() => {
    let frame;
    const smooth = () => {
      setSmothScrol((prev) => prev + (scrollProgress - prev) * 0.08);
      frame = requestAnimationFrame(smooth);
    }
    smooth();
    return () => cancelAnimationFrame(frame)
  }, [scrollProgress]);

  useEffect(() => {
    const loadedImages = [];
    let loadedCount = 0;

    imageManifest.forEach((src, index) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedImages[index] = img;
        loadedCount++;
        if (loadedCount == imageManifest.length) {
          setImages([...loadedImages]);
        }
      }

    })
  }, []);

  useEffect(() => {
    let canvas = canvasRef.current;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  useEffect(() => {
    if (!canvasRef.current || images.length === 0) return;
    const render = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (smothScrol < 0.99) {
        const normalized = Math.min(smothScrol / 0.99, 1);
        const frameIndex = Math.min(Math.floor(normalized * imageManifest.length), imageManifest.length - 1);
        const img = images[frameIndex];
        if (img) {
          const canvasRatio = canvas.width / canvas.height;
          const imgRatio = img.width / img.height;

          let drawWidth, drawHeight, offsetX = 0, offsetY = 0;

          if (canvasRatio > imgRatio) {
            drawWidth = canvas.width;
            drawHeight = canvas.width / imgRatio;
            offsetY = (canvas.height - drawHeight) / 2;
          } else {
            drawWidth = canvas.height * imgRatio;
            drawHeight = canvas.height;
            offsetX = (canvas.width - drawWidth) / 2;
          }
          ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        }
      }
      requestRef.current = requestAnimationFrame(render);
    }
    requestRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(requestRef.current);

  }, [images, smothScrol])


  return (<canvas
    ref={canvasRef}
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: 0,
      transition: 'opacity 0.3s ease',
      background: '#000',
      border: '10px solid black',
    }}>

  </canvas>)
};

export default ScrollCanvas;