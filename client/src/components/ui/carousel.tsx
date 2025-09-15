import * as React from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

// Simple carousel API type that mimics the original
type CarouselApi = {
  selectedScrollSnap: () => number
  scrollTo: (index: number) => void
  on: (event: string, callback: () => void) => void
  off: (event: string, callback: () => void) => void
  canScrollPrev: () => boolean
  canScrollNext: () => boolean
  scrollPrev: () => void
  scrollNext: () => void
}

type CarouselProps = {
  opts?: any
  plugins?: any
  orientation?: "horizontal" | "vertical"
  setApi?: (api: CarouselApi) => void
  className?: string
  children?: React.ReactNode
}

type CarouselContextProps = {
  carouselRef: React.RefObject<HTMLDivElement>
  api: CarouselApi | null
  scrollPrev: () => void
  scrollNext: () => void
  canScrollPrev: boolean
  canScrollNext: boolean
  orientation: "horizontal" | "vertical"
}

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />")
  }
  return context
}

const Carousel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & CarouselProps
>(
  (
    {
      orientation = "horizontal",
      opts,
      setApi,
      plugins,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const carouselRef = React.useRef<HTMLDivElement>(null)
    const [currentIndex, setCurrentIndex] = React.useState(0)
    const [canScrollPrev, setCanScrollPrev] = React.useState(false)
    const [canScrollNext, setCanScrollNext] = React.useState(true)
    
    // Track scroll callbacks for the API
    const scrollCallbacks = React.useRef<Array<() => void>>([])

    // Create a simple API that mimics the original
    const api: CarouselApi = React.useMemo(() => ({
      selectedScrollSnap: () => currentIndex,
      scrollTo: (index: number) => {
        if (carouselRef.current) {
          const items = carouselRef.current.querySelectorAll('[data-carousel-item]')
          if (items[index]) {
            const item = items[index] as HTMLElement
            const container = carouselRef.current
            const scrollLeft = item.offsetLeft - container.offsetLeft
            container.scrollTo({ left: scrollLeft, behavior: 'smooth' })
            setCurrentIndex(index)
          }
        }
      },
      on: (event: string, callback: () => void) => {
        if (event === 'select') {
          scrollCallbacks.current.push(callback)
        }
      },
      off: (event: string, callback: () => void) => {
        if (event === 'select') {
          scrollCallbacks.current = scrollCallbacks.current.filter(cb => cb !== callback)
        }
      },
      canScrollPrev: () => canScrollPrev,
      canScrollNext: () => canScrollNext,
      scrollPrev: () => scrollPrev(),
      scrollNext: () => scrollNext()
    }), [currentIndex, canScrollPrev, canScrollNext])

    const scrollPrev = React.useCallback(() => {
      if (carouselRef.current && currentIndex > 0) {
        const newIndex = currentIndex - 1
        api.scrollTo(newIndex)
      }
    }, [currentIndex, api])

    const scrollNext = React.useCallback(() => {
      if (carouselRef.current) {
        const items = carouselRef.current.querySelectorAll('[data-carousel-item]')
        if (currentIndex < items.length - 1) {
          const newIndex = currentIndex + 1
          api.scrollTo(newIndex)
        }
      }
    }, [currentIndex, api])

    // Update scroll state based on current position
    const updateScrollState = React.useCallback(() => {
      if (carouselRef.current) {
        const container = carouselRef.current
        const scrollLeft = container.scrollLeft
        const scrollWidth = container.scrollWidth
        const clientWidth = container.clientWidth
        
        // Calculate current index based on scroll position
        const items = container.querySelectorAll('[data-carousel-item]')
        let newIndex = 0
        let minDistance = Infinity
        
        items.forEach((item, index) => {
          const element = item as HTMLElement
          const itemLeft = element.offsetLeft - container.offsetLeft
          const distance = Math.abs(scrollLeft - itemLeft)
          if (distance < minDistance) {
            minDistance = distance
            newIndex = index
          }
        })
        
        if (newIndex !== currentIndex) {
          setCurrentIndex(newIndex)
          // Call all registered callbacks
          scrollCallbacks.current.forEach(callback => callback())
        }
        
        setCanScrollPrev(scrollLeft > 10)
        setCanScrollNext(scrollLeft < scrollWidth - clientWidth - 10)
      }
    }, [currentIndex])

    // Handle scroll events
    React.useEffect(() => {
      const container = carouselRef.current
      if (!container) return

      let scrollTimeout: NodeJS.Timeout

      const handleScroll = () => {
        clearTimeout(scrollTimeout)
        scrollTimeout = setTimeout(() => {
          updateScrollState()
        }, 100)
      }

      container.addEventListener('scroll', handleScroll)
      
      // Initial state
      updateScrollState()

      return () => {
        clearTimeout(scrollTimeout)
        container.removeEventListener('scroll', handleScroll)
      }
    }, [updateScrollState])

    // Set API for parent component
    React.useEffect(() => {
      if (setApi) {
        setApi(api)
      }
    }, [api, setApi])

    const handleKeyDown = React.useCallback(
      (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault()
          scrollPrev()
        } else if (event.key === "ArrowRight") {
          event.preventDefault()
          scrollNext()
        }
      },
      [scrollPrev, scrollNext]
    )

    return (
      <CarouselContext.Provider
        value={{
          carouselRef,
          api,
          orientation,
          scrollPrev,
          scrollNext,
          canScrollPrev,
          canScrollNext,
        }}
      >
        <div
          ref={ref}
          onKeyDownCapture={handleKeyDown}
          className={cn("relative", className)}
          role="region"
          aria-roledescription="carousel"
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    )
  }
)
Carousel.displayName = "Carousel"

const CarouselContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const { carouselRef, orientation } = useCarousel()

  // Add CSS for smooth scrolling and snap behavior
  React.useEffect(() => {
    if (typeof document !== 'undefined') {
      const styleId = 'carousel-styles'
      if (!document.getElementById(styleId)) {
        const style = document.createElement('style')
        style.id = styleId
        style.textContent = `
          .carousel-scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .carousel-scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .carousel-scroll-snap {
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            -webkit-overflow-scrolling: touch;
          }
          .carousel-scroll-snap > * {
            scroll-snap-align: start;
          }
        `
        document.head.appendChild(style)
      }
    }
  }, [])

  return (
    <div className="overflow-hidden">
      <div
        ref={carouselRef}
        className={cn(
          "flex overflow-x-auto carousel-scrollbar-hide carousel-scroll-snap",
          orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </div>
  )
})
CarouselContent.displayName = "CarouselContent"

const CarouselItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { orientation } = useCarousel()

  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      data-carousel-item
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className
      )}
      {...props}
    />
  )
})
CarouselItem.displayName = "CarouselItem"

const CarouselPrevious = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <Button
      ref={ref}
      variant={variant}
      size={size}
      className={cn(
        "absolute h-8 w-8 rounded-full",
        orientation === "horizontal"
          ? "-left-12 top-1/2 -translate-y-1/2"
          : "-top-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ArrowLeft className="h-4 w-4" />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
})
CarouselPrevious.displayName = "CarouselPrevious"

const CarouselNext = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <Button
      ref={ref}
      variant={variant}
      size={size}
      className={cn(
        "absolute h-8 w-8 rounded-full",
        orientation === "horizontal"
          ? "-right-12 top-1/2 -translate-y-1/2"
          : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90",
        className
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ArrowRight className="h-4 w-4" />
      <span className="sr-only">Next slide</span>
    </Button>
  )
})
CarouselNext.displayName = "CarouselNext"

export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
}