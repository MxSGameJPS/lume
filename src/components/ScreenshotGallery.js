"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import styles from "./ScreenshotGallery.module.css";
import { Ionicons } from "react-icons/io5"; // Precisaremos ver se tem react-icons ou usar svg puro

export default function ScreenshotGallery({ images }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Drag logic
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Velocidade do scroll
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <>
      <div
        className={styles.galleryContainer}
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        {images.map((src, index) => (
          <div
            key={index}
            className={styles.imageCard}
            onClick={() => !isDragging && setSelectedImage(src)} // Evita abrir se estiver arrastando
          >
            <Image
              src={src}
              alt={`Screenshot ${index + 1}`}
              width={280}
              height={600}
              className={styles.image}
              unoptimized
              draggable={false} // Importante para não bugar o drag customizado
            />
            <div className={styles.overlay}>
              <span>Ver Ampliado</span>
            </div>
          </div>
        ))}
      </div>

      {/* LIGHTBOX MODAL */}
      {selectedImage && (
        <div className={styles.lightbox} onClick={() => setSelectedImage(null)}>
          <div
            className={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage}
              alt="Ampliado"
              width={400}
              height={850}
              className={styles.lightboxImage}
              unoptimized
            />
            <button
              className={styles.closeButton}
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}
