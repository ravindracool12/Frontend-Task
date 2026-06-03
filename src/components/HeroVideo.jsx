import React from 'react';
import mallVideo from '../assets/video/mall.mp4';
export default function HeroVideo() {
  return (
    <section className="relative h-screen">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={mallVideo} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center">
          <p className="uppercase tracking-widest text-yellow-400">
            Global Destination
          </p>

          <h1 className="text-7xl font-bold max-w-5xl">
            The Future Of Retail,
            Entertainment &
            Experiences
          </h1>
        </div>
      </div>
    </section>
  );
}