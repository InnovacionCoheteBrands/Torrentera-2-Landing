import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, Pause, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface GalleryImage {
  id: string;
  url: string;
  thumbnail: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

interface ImageGalleryProps {
  images: GalleryImage[];
  onImageClick?: (index: number) => void;
  className?: string;
  showThumbnails?: boolean;
  showControls?: boolean;
  showCounter?: boolean;
  autoplay?: boolean;
  autoplayInterval?: number;
  aspectRatio?: 'auto' | 'square' | '4:3' | '16:9' | '3:2';
  thumbnailPosition?: 'bottom' | 'right';
  maxHeight?: string;
  loadingStrategy?: 'eager' | 'lazy';
  showFullscreenButton?: boolean;
}

export function ImageGallery({
  images,
  onImageClick,
  className,
  showThumbnails = true,
  showControls = true,
  showCounter = true,
  autoplay = false,
  autoplayInterval = 5000,
  aspectRatio = 'auto',
  thumbnailPosition = 'bottom',
  maxHeight = '400px',
  loadingStrategy = 'lazy',
  showFullscreenButton = true
}: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set([0]));
  const intervalRef = useRef<NodeJS.Timeout>();
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const currentImage = images[currentIndex];

  // Handle autoplay
  useEffect(() => {
    if (isPlaying && images.length > 1) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, autoplayInterval);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, images.length, autoplayInterval]);

  // Preload adjacent images - simplified to avoid infinite re-renders
  useEffect(() => {
    // Simple preloading without complex state management
    const imagesToPreload = [currentIndex];
    if (currentIndex > 0) imagesToPreload.push(currentIndex - 1);
    if (currentIndex < images.length - 1) imagesToPreload.push(currentIndex + 1);
    
    // Preload images in the background
    imagesToPreload.forEach(index => {
      if (images[index]?.url) {
        const img = new Image();
        img.src = images[index].url;
      }
    });
  }, [currentIndex, images]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target !== document.body) return; // Only when not in input
      
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          goToPrevious();
          break;
        case 'ArrowRight':
          e.preventDefault();
          goToNext();
          break;
        case ' ':
          e.preventDefault();
          togglePlayback();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, isPlaying]);

  const goToNext = () => {
    if (images.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const goToPrevious = () => {
    if (images.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToIndex = (index: number) => {
    setCurrentIndex(index);
  };

  const togglePlayback = () => {
    setIsPlaying(prev => !prev);
  };

  const handleFullscreen = () => {
    onImageClick?.(currentIndex);
  };

  // Touch/swipe handling
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      goToNext();
    } else if (isRightSwipe) {
      goToPrevious();
    }

    // Reset
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  const getAspectRatioClass = () => {
    switch (aspectRatio) {
      case 'square':
        return 'aspect-square';
      case '4:3':
        return 'aspect-[4/3]';
      case '16:9':
        return 'aspect-video';
      case '3:2':
        return 'aspect-[3/2]';
      default:
        return '';
    }
  };

  if (images.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 bg-muted rounded-lg">
        <p className="text-muted-foreground">No hay imágenes disponibles</p>
      </div>
    );
  }

  return (
    <div 
      className={cn(
        "relative bg-muted rounded-lg overflow-hidden",
        thumbnailPosition === 'right' ? 'flex gap-4' : 'space-y-4',
        className
      )}
      data-testid="image-gallery"
    >
      {/* Main Image Container */}
      <div 
        className={cn(
          "relative group",
          thumbnailPosition === 'right' ? 'flex-1' : 'w-full',
          getAspectRatioClass()
        )}
        style={aspectRatio === 'auto' ? { maxHeight } : undefined}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Navigation Controls */}
        {showControls && images.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="sm"
              onClick={goToPrevious}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-black/20 text-white hover:bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
              data-testid="gallery-prev-btn"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={goToNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-black/20 text-white hover:bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"
              data-testid="gallery-next-btn"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </>
        )}

        {/* Top Controls */}
        <div className="absolute top-2 right-2 flex items-center gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
          {/* Counter */}
          {showCounter && images.length > 1 && (
            <Badge variant="secondary" className="bg-black/40 text-white border-none">
              {currentIndex + 1} / {images.length}
            </Badge>
          )}

          {/* Autoplay Toggle */}
          {images.length > 1 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={togglePlayback}
              className="h-8 w-8 p-0 bg-black/20 text-white hover:bg-black/40"
              data-testid="gallery-play-toggle"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="h-4 w-4" />
              )}
            </Button>
          )}

          {/* Fullscreen Button */}
          {showFullscreenButton && onImageClick && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleFullscreen}
              className="h-8 w-8 p-0 bg-black/20 text-white hover:bg-black/40"
              data-testid="gallery-fullscreen-btn"
            >
              <Maximize2 className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Main Image */}
        <div className="relative w-full h-full bg-muted">
          <img
            src={currentImage.url}
            alt={currentImage.alt}
            className="w-full h-full object-cover cursor-pointer transition-transform duration-300 hover:scale-105"
            onClick={() => onImageClick?.(currentIndex)}
            loading={loadingStrategy}
            data-testid="gallery-main-image"
          />
          
          {/* Image Caption */}
          {currentImage.caption && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <p className="text-white text-sm leading-relaxed">
                {currentImage.caption}
              </p>
            </div>
          )}
        </div>

        {/* Loading Indicator */}
        <div className="absolute inset-0 flex items-center justify-center bg-muted">
          <div className="animate-pulse bg-muted-foreground/20 w-full h-full rounded" />
        </div>
      </div>

      {/* Thumbnails */}
      {showThumbnails && images.length > 1 && (
        <div 
          className={cn(
            "flex gap-2 overflow-x-auto",
            thumbnailPosition === 'bottom' && "justify-center px-4 pb-2",
            thumbnailPosition === 'right' && "flex-col w-20 overflow-y-auto max-h-80"
          )}
          data-testid="gallery-thumbnails"
        >
          {images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => goToIndex(index)}
              className={cn(
                "flex-shrink-0 relative rounded border-2 overflow-hidden transition-all duration-200",
                thumbnailPosition === 'bottom' ? "w-16 h-12" : "w-16 h-12 mb-2",
                index === currentIndex 
                  ? "border-primary ring-2 ring-primary/20 scale-110" 
                  : "border-transparent hover:border-border"
              )}
              data-testid={`gallery-thumbnail-${index}`}
            >
              <img
                src={image.thumbnail}
                alt={`Miniatura ${index + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {index === currentIndex && (
                <div className="absolute inset-0 bg-primary/20" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default ImageGallery;