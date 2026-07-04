import { Features } from "./Features";
import { useState } from "react";
import Image from "next/image";

export function VideoSection() {
  // YouTube video ID extracted from https://www.youtube.com/watch?v=PPZ0f4ZTRos
  const youtubeVideoId = "PPZ0f4ZTRos";
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-6 -mt-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Outer container with theme-consistent styling */}
        <div className="bg-card/50 backdrop-blur-sm rounded-2xl border border-border p-8">
          {/* Inner video container for YouTube embed */}
          <div className="relative aspect-video bg-muted rounded-xl overflow-hidden group">
            {/* Overlay to hide video title */}
            <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black/60 to-transparent z-10 pointer-events-none opacity-0 group-hover:opacity-0" />

            {isPlaying ? (
              // YouTube iframe - Only loads when user clicks play
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1&modestbranding=1&rel=0&showinfo=0&controls=1&fs=1&disablekb=1&iv_load_policy=3&cc_load_policy=0&title=0`}
                title="ANTS Platform 3D Animation"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            ) : (
              // YouTube thumbnail - Click to play
              <div
                onClick={() => setIsPlaying(true)}
                className="absolute inset-0 w-full h-full cursor-pointer"
              >
                {/* YouTube Thumbnail Image */}
                <Image
                  src={`https://img.youtube.com/vi/${youtubeVideoId}/maxresdefault.jpg`}
                  alt="ANTS Platform 3D Animation"
                  fill
                  className="object-cover"
                  priority
                />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Image
                    src="/youtube.png"
                    alt="Play Video"
                    width={80}
                    height={80}
                    className="hover:scale-110 transition-transform duration-200"
                    priority
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Features />
    </section>
  );
}