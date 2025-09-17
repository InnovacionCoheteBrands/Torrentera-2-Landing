import { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ExpandableCardProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  expandedContent: React.ReactNode;
  defaultExpanded?: boolean;
  onExpandChange?: (expanded: boolean) => void;
  className?: string;
  headerClassName?: string;
  contentClassName?: string;
  expandedContentClassName?: string;
  triggerClassName?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  expandTrigger?: 'button' | 'card' | 'header';
  animationDuration?: number;
}

export function ExpandableCard({
  children,
  title,
  subtitle,
  expandedContent,
  defaultExpanded = false,
  onExpandChange,
  className,
  headerClassName,
  contentClassName,
  expandedContentClassName,
  triggerClassName,
  icon,
  disabled = false,
  expandTrigger = 'button',
  animationDuration = 300
}: ExpandableCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const expandedRef = useRef<HTMLDivElement>(null);

  const handleToggle = () => {
    if (disabled) return;
    
    const newExpanded = !isExpanded;
    setIsTransitioning(true);
    setIsExpanded(newExpanded);
    onExpandChange?.(newExpanded);
    
    // Reset transition state after animation
    setTimeout(() => {
      setIsTransitioning(false);
    }, animationDuration);
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleToggle();
    }
  };

  useEffect(() => {
    // Handle smooth height animation
    if (expandedRef.current) {
      const element = expandedRef.current;
      if (isExpanded) {
        element.style.height = '0px';
        element.style.overflow = 'hidden';
        requestAnimationFrame(() => {
          element.style.height = `${element.scrollHeight}px`;
          element.style.transition = `height ${animationDuration}ms cubic-bezier(0.16, 1, 0.3, 1)`;
        });
        
        setTimeout(() => {
          element.style.height = 'auto';
          element.style.overflow = 'visible';
        }, animationDuration);
      } else {
        element.style.height = `${element.scrollHeight}px`;
        element.style.overflow = 'hidden';
        requestAnimationFrame(() => {
          element.style.height = '0px';
          element.style.transition = `height ${animationDuration}ms cubic-bezier(0.16, 1, 0.3, 1)`;
        });
        
        setTimeout(() => {
          element.style.overflow = 'hidden';
        }, animationDuration);
      }
    }
  }, [isExpanded, animationDuration]);

  const ExpandIcon = isExpanded ? ChevronUp : ChevronDown;

  const renderTrigger = () => {
    if (expandTrigger === 'button') {
      return (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleToggle}
          disabled={disabled}
          className={cn(
            "h-8 w-8 p-0 transition-transform duration-300",
            isExpanded && "rotate-180",
            triggerClassName
          )}
          data-testid="expandable-card-trigger"
          aria-expanded={isExpanded}
          aria-label={isExpanded ? "Contraer contenido" : "Expandir contenido"}
        >
          <ExpandIcon className="h-4 w-4" />
        </Button>
      );
    }
    
    return null;
  };

  const cardProps = {
    ...(expandTrigger === 'card' ? {
      onClick: handleToggle,
      onKeyDown: handleKeyDown,
      tabIndex: disabled ? -1 : 0,
      role: "button",
      "aria-expanded": isExpanded,
      "aria-label": isExpanded ? "Contraer contenido" : "Expandir contenido"
    } : {}),
    className: cn(
      "transition-all duration-300",
      expandTrigger === 'card' && !disabled && "cursor-pointer hover-elevate",
      disabled && "opacity-50 cursor-not-allowed",
      isTransitioning && "pointer-events-none",
      className
    ),
    "data-testid": "expandable-card"
  };

  const headerProps = {
    ...(expandTrigger === 'header' ? {
      onClick: handleToggle,
      onKeyDown: handleKeyDown,
      tabIndex: disabled ? -1 : 0,
      role: "button",
      "aria-expanded": isExpanded,
      "aria-label": isExpanded ? "Contraer contenido" : "Expandir contenido"
    } : {}),
    className: cn(
      "flex items-center justify-between",
      expandTrigger === 'header' && !disabled && "cursor-pointer hover-elevate rounded-lg",
      headerClassName
    )
  };

  return (
    <Card {...cardProps}>
      {(title || subtitle || icon) && (
        <CardHeader {...headerProps}>
          <div className="flex items-center gap-3">
            {icon && (
              <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                {icon}
              </div>
            )}
            <div className="flex-1">
              {title && (
                <h3 className="font-semibold text-foreground text-lg leading-tight">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-muted-foreground text-sm mt-1">
                  {subtitle}
                </p>
              )}
            </div>
            {expandTrigger === 'button' && renderTrigger()}
            {expandTrigger === 'header' && (
              <ExpandIcon 
                className={cn(
                  "h-5 w-5 text-muted-foreground transition-transform duration-300",
                  isExpanded && "rotate-180"
                )} 
              />
            )}
          </div>
        </CardHeader>
      )}
      
      <CardContent className={cn("space-y-4", contentClassName)}>
        {children}
        
        {/* Expanded Content */}
        <div
          ref={expandedRef}
          className={cn(
            "overflow-hidden transition-all",
            !isExpanded && "h-0",
            expandedContentClassName
          )}
          aria-hidden={!isExpanded}
        >
          <div className="pt-4 border-t border-border/50">
            {expandedContent}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export interface ExpandableCardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function ExpandableCardHeader({ children, className }: ExpandableCardHeaderProps) {
  return (
    <div className={cn("space-y-1", className)}>
      {children}
    </div>
  );
}

export interface ExpandableCardTitleProps {
  children: React.ReactNode;
  className?: string;
}

export function ExpandableCardTitle({ children, className }: ExpandableCardTitleProps) {
  return (
    <h4 className={cn("font-semibold text-foreground leading-tight", className)}>
      {children}
    </h4>
  );
}

export interface ExpandableCardDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export function ExpandableCardDescription({ children, className }: ExpandableCardDescriptionProps) {
  return (
    <p className={cn("text-muted-foreground text-sm", className)}>
      {children}
    </p>
  );
}