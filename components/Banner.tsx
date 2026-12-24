"use client";

import { useEffect, useRef } from "react";
import styles from "./Banner.module.css";

interface BannerProps {
  imageUrl: string;
  title: string;
  subtitle: string;
}

export default function Banner({ imageUrl, title, subtitle }: BannerProps) {
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const y = window.scrollY;
      // Image moves slower, text moves a touch faster -> parallax.
      if (imageRef.current) {
        imageRef.current.style.transform = `translateY(${y * 0.3}px)`;
      }
      if (contentRef.current) {
        contentRef.current.style.transform = `translateY(${y * 0.5}px)`;
      }
      frame = 0;
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className={styles.banner} aria-label="Page banner">
      <div className={styles.imageLayer} ref={imageRef}>
        {/* Plain <img> so the CMS can swap the source freely. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageUrl} alt="" aria-hidden="true" />
      </div>

      <div className={styles.content} ref={contentRef}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>

      <div className={styles.slant} aria-hidden="true" />
    </section>
  );
}
