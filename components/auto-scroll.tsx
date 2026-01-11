"use client";

import Image from "next/image";
import React from "react";

interface AutoScrollProps {
  images: { id: string | number; image: string }[];
  speed?: number;
}

export default function AutoScroll({ images, speed = 5000 }: AutoScrollProps) {
  return (
    <div className="relative w-full overflow-hidden h-20 p-4">
      <div className="absolute flex">
        {[...Array(3)].map((_, sectionIndex) => (
          <section
            key={sectionIndex}
            style={{ animationDuration: `${speed}ms` }}
            className="flex animate-scroll"
          >
            {images.map(({ id, image }) => (
              <div key={id} className="flex items-center justify-center p-8">
                <Image
                  src={image}
                  alt={`${id}`}
                  width={200}
                  height={80}
                  className="object-cover max-w-[150px] h-20 rounded-md shadow-sm"
                />
              </div>                                          
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
