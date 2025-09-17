import { useState, useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight, Download, Share2, Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface LightboxImage {
  id: string;
  url: string;
  thumbnail: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

interface LightboxModalProps {
  images: LightboxImage[];
  isOpen: boolean;
  onClose: () => void;
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
  title?: string;
  showThumbnails?: boolean;
  showControls?: boolean;
  showDownload?: boolean;
  showShare?: boolean;
  allowZoom?: boolean;
  showCounter?: boolean;
  className?: string;
}

export function LightboxModal({
  images,
  isOpen,
  onClose,
  initialIndex = 0,
  onIndexChange,
  title,
  showThumbnails = true,
  showControls = true,
  showDownload = false,
  showShare = false,
  allowZoom = true,
  showCounter = true,
  className
}: LightboxModalProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentImage = images[currentIndex];

  // Reset state when modal opens/closes or index changes
  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
      setIsZoomed(false);
      setZoomLevel(1);
      setImageLoaded(false);
      setImageError(false);
    }
  }, [isOpen, initialIndex]);

  // Handle index change
  useEffect(() => {
    onIndexChange?.(currentIndex);
    setImageLoaded(false);
    setImageError(false);
    setIsZoomed(false);
    setZoomLevel(1);
  }, [currentIndex, onIndexChange]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          goToPrevious();
          break;
        case 'ArrowRight':
          e.preventDefault();
          goToNext();
          break;
        case 'Escape':
          e.preventDefault();
          onClose();
          break;
        case '+':
        case '=':
          e.preventDefault();
          handleZoomIn();
          break;
        case '-':
          e.preventDefault();
          handleZoomOut();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex, zoomLevel]);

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

  const handleZoomIn = () => {
    if (!allowZoom) return;
    const newZoom = Math.min(zoomLevel * 1.2, 3);
    setZoomLevel(newZoom);
    setIsZoomed(newZoom > 1);
  };

  const handleZoomOut = () => {
    if (!allowZoom) return;
    const newZoom = Math.max(zoomLevel / 1.2, 1);
    setZoomLevel(newZoom);
    setIsZoomed(newZoom > 1);
  };

  const resetZoom = () => {
    setZoomLevel(1);
    setIsZoomed(false);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
    setImageError(false);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(false);
  };

  const handleDownload = async () => {
    if (!currentImage || !showDownload) return;
    
    try {
      const response = await fetch(currentImage.url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${currentImage.alt || 'image'}-${currentImage.id}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
    }
  };

  const handleShare = async () => {
    if (!currentImage || !showShare) return;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: currentImage.alt || 'Imagen',
          text: currentImage.caption || '',
          url: currentImage.url,
        });
      } catch (error) {
        console.error('Share failed:', error);
      }
    } else {
      // Fallback to copy URL
      try {
        await navigator.clipboard.writeText(currentImage.url);
        // Could add toast notification here
      } catch (error) {
        console.error('Copy to clipboard failed:', error);
      }
    }
  };

  if (!currentImage) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className={cn(
          "max-w-7xl w-full h-[90vh] p-0 gap-0 bg-black/95 border-none text-white",
          className
        )}
        aria-describedby="lightbox-description"
      >
        <DialogHeader className="absolute top-4 left-4 right-4 z-50 flex-row items-center justify-between p-0 space-y-0">
          <div className="flex items-center gap-4">
            {title && (
              <DialogTitle className="text-white font-semibold text-lg">
                {title}
              </DialogTitle>
            )}
            {showCounter && images.length > 1 && (
              <Badge variant="secondary" className="bg-white/10 text-white border-white/20">
                {currentIndex + 1} / {images.length}
              </Badge>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            {allowZoom && (
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleZoomOut}
                  disabled={zoomLevel <= 1}
                  className="h-8 w-8 p-0 text-white hover:bg-white/10"
                  data-testid="zoom-out-btn"
                >
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleZoomIn}
                  disabled={zoomLevel >= 3}
                  className="h-8 w-8 p-0 text-white hover:bg-white/10"
                  data-testid="zoom-in-btn"
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>
                {isZoomed && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={resetZoom}
                    className="h-8 w-8 p-0 text-white hover:bg-white/10"
                    data-testid="reset-zoom-btn"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            )}
            
            {showDownload && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDownload}
                className="h-8 w-8 p-0 text-white hover:bg-white/10"
                data-testid="download-btn"
              >
                <Download className="h-4 w-4" />
              </Button>
            )}
            
            {showShare && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleShare}
                className="h-8 w-8 p-0 text-white hover:bg-white/10"
                data-testid="share-btn"
              >
                <Share2 className="h-4 w-4" />
              </Button>
            )}
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-8 w-8 p-0 text-white hover:bg-white/10"
              data-testid="close-lightbox-btn"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        {/* Main Image Container */}
        <div 
          ref={containerRef}
          className="relative flex-1 flex items-center justify-center p-4 overflow-hidden"
          data-testid="lightbox-image-container"
        >
          {/* Navigation Arrows */}
          {showControls && images.length > 1 && (
            <>
              <Button
                variant="ghost"
                size="lg"
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 p-0 bg-black/20 text-white hover:bg-black/40 z-40"
                data-testid="prev-image-btn"
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              
              <Button
                variant="ghost"
                size="lg"
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 p-0 bg-black/20 text-white hover:bg-black/40 z-40"
                data-testid="next-image-btn"
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </>
          )}

          {/* Loading State */}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-white" />
            </div>
          )}

          {/* Error State */}
          {imageError && (
            <div className="flex flex-col items-center justify-center text-white/60">
              <X className="h-12 w-12 mb-2" />
              <p>No se pudo cargar la imagen</p>
            </div>
          )}

          {/* Main Image */}
          <img
            ref={imageRef}
            src={currentImage.url}
            alt={currentImage.alt}
            onLoad={handleImageLoad}
            onError={handleImageError}
            className={cn(
              "max-w-full max-h-full object-contain transition-all duration-300 cursor-pointer",
              isZoomed && "cursor-zoom-out",
              !imageLoaded && "opacity-0"
            )}
            style={{
              transform: `scale(${zoomLevel})`,
              transformOrigin: 'center',
            }}
            onClick={allowZoom ? (isZoomed ? resetZoom : handleZoomIn) : undefined}
            data-testid="lightbox-main-image"
          />
        </div>

        {/* Image Caption */}
        {currentImage.caption && (
          <div className="absolute bottom-20 left-4 right-4 text-center">
            <p 
              id="lightbox-description"
              className="text-white/80 text-sm bg-black/40 rounded px-4 py-2 backdrop-blur-sm"
            >
              {currentImage.caption}
            </p>
          </div>
        )}

        {/* Thumbnails */}
        {showThumbnails && images.length > 1 && (
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center">
            <div className="flex items-center gap-2 max-w-full overflow-x-auto px-4 py-2 bg-black/40 rounded-lg backdrop-blur-sm">
              {images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => goToIndex(index)}
                  className={cn(
                    "flex-shrink-0 w-12 h-12 rounded border-2 overflow-hidden transition-all duration-200",
                    index === currentIndex 
                      ? "border-white/80 scale-110" 
                      : "border-white/30 hover:border-white/60"
                  )}
                  data-testid={`thumbnail-${index}`}
                >
                  <img
                    src={image.thumbnail}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}