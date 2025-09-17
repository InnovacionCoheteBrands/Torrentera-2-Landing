import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Check, AlertCircle, Save, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface FormStep {
  id: string;
  title: string;
  description: string;
  content: React.ReactNode;
  validation?: () => boolean | Promise<boolean>;
  isOptional?: boolean;
  skipCondition?: () => boolean;
}

interface MultiStepFormProps {
  steps: FormStep[];
  onStepChange?: (step: number) => void;
  onComplete?: () => void;
  onSave?: (step: number, data: any) => void;
  className?: string;
  showProgress?: boolean;
  showStepNumbers?: boolean;
  allowSkipSteps?: boolean;
  autoSave?: boolean;
  autoSaveInterval?: number;
  persistKey?: string;
  showStepNavigation?: boolean;
  showActionButtons?: boolean;
  nextButtonText?: string;
  prevButtonText?: string;
  submitButtonText?: string;
  saveButtonText?: string;
  loadingStep?: number;
}

export function MultiStepForm({
  steps,
  onStepChange,
  onComplete,
  onSave,
  className,
  showProgress = true,
  showStepNumbers = true,
  allowSkipSteps = false,
  autoSave = false,
  autoSaveInterval = 30000,
  persistKey,
  showStepNavigation = true,
  showActionButtons = true,
  nextButtonText = "Siguiente",
  prevButtonText = "Anterior",
  submitButtonText = "Completar",
  saveButtonText = "Guardar",
  loadingStep
}: MultiStepFormProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [validatedSteps, setValidatedSteps] = useState<Set<number>>(new Set());
  const [isValidating, setIsValidating] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isDirty, setIsDirty] = useState(false);
  const autoSaveTimeoutRef = useRef<NodeJS.Timeout>();
  const formRef = useRef<HTMLDivElement>(null);

  const totalSteps = steps.length;
  const currentStepData = steps[currentStep];
  const progress = totalSteps > 0 ? ((currentStep + 1) / totalSteps) * 100 : 0;

  // Initialize from localStorage if persistKey is provided
  useEffect(() => {
    if (persistKey) {
      try {
        const saved = localStorage.getItem(`multi-step-form-${persistKey}`);
        if (saved) {
          const data = JSON.parse(saved);
          setCurrentStep(data.currentStep || 0);
          setCompletedSteps(new Set(data.completedSteps || []));
          setValidatedSteps(new Set(data.validatedSteps || []));
          if (data.lastSaved) {
            setLastSaved(new Date(data.lastSaved));
          }
        }
      } catch (error) {
        console.error('Failed to load saved form state:', error);
      }
    }
  }, [persistKey]);

  // Auto-save functionality
  useEffect(() => {
    if (autoSave && isDirty) {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
      
      autoSaveTimeoutRef.current = setTimeout(() => {
        handleAutoSave();
      }, autoSaveInterval);
    }

    return () => {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
    };
  }, [autoSave, isDirty, autoSaveInterval]);

  // Notify step changes
  useEffect(() => {
    onStepChange?.(currentStep);
  }, [currentStep, onStepChange]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return; // Don't interfere with form inputs
      }

      if (e.key === 'ArrowRight' && e.ctrlKey) {
        e.preventDefault();
        goToNext();
      } else if (e.key === 'ArrowLeft' && e.ctrlKey) {
        e.preventDefault();
        goToPrevious();
      } else if (e.key === 's' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        handleManualSave();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentStep]);

  const handleAutoSave = () => {
    const now = new Date();
    setLastSaved(now);
    setIsDirty(false);
    
    if (persistKey) {
      const formState = {
        currentStep,
        completedSteps: Array.from(completedSteps),
        validatedSteps: Array.from(validatedSteps),
        lastSaved: now.toISOString()
      };
      localStorage.setItem(`multi-step-form-${persistKey}`, JSON.stringify(formState));
    }
    
    onSave?.(currentStep, { completedSteps: Array.from(completedSteps) });
  };

  const handleManualSave = () => {
    handleAutoSave();
    // Could add toast notification here
  };

  const validateCurrentStep = async (): Promise<boolean> => {
    if (!currentStepData.validation) return true;
    
    setIsValidating(true);
    try {
      const isValid = await currentStepData.validation();
      if (isValid) {
        setValidatedSteps(prev => new Set([...prev, currentStep]));
      }
      return isValid;
    } catch (error) {
      console.error('Step validation failed:', error);
      return false;
    } finally {
      setIsValidating(false);
    }
  };

  const goToNext = async () => {
    // Check if step should be skipped
    if (currentStepData.skipCondition?.()) {
      setCompletedSteps(prev => new Set([...prev, currentStep]));
      if (currentStep < totalSteps - 1) {
        setCurrentStep(prev => prev + 1);
        setIsDirty(true);
      }
      return;
    }

    // Validate current step
    const isValid = await validateCurrentStep();
    if (!isValid && !allowSkipSteps) return;

    // Mark step as completed
    setCompletedSteps(prev => new Set([...prev, currentStep]));
    setIsDirty(true);

    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Final step - complete form
      onComplete?.();
    }
  };

  const goToPrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      setIsDirty(true);
    }
  };

  const goToStep = async (stepIndex: number) => {
    if (stepIndex === currentStep) return;
    
    // If going forward, validate intermediate steps
    if (stepIndex > currentStep && !allowSkipSteps) {
      for (let i = currentStep; i < stepIndex; i++) {
        const step = steps[i];
        if (step.validation && !validatedSteps.has(i)) {
          // Focus on the first invalid step
          setCurrentStep(i);
          return;
        }
      }
    }
    
    setCurrentStep(stepIndex);
    setIsDirty(true);
  };

  const isStepCompleted = (stepIndex: number) => {
    return completedSteps.has(stepIndex);
  };

  const isStepValidated = (stepIndex: number) => {
    return validatedSteps.has(stepIndex);
  };

  const canNavigateToStep = (stepIndex: number) => {
    if (allowSkipSteps) return true;
    if (stepIndex <= currentStep) return true;
    
    // Check if all previous steps are completed
    for (let i = 0; i < stepIndex; i++) {
      if (!isStepCompleted(i) && !steps[i].isOptional) {
        return false;
      }
    }
    return true;
  };

  return (
    <div className={cn("space-y-6", className)} ref={formRef} data-testid="multi-step-form">
      {/* Progress Header */}
      <div className="space-y-4">
        {showProgress && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                Paso {currentStep + 1} de {totalSteps}
              </span>
              {autoSave && lastSaved && (
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  <span className="text-xs">
                    Guardado {lastSaved.toLocaleTimeString()}
                  </span>
                </div>
              )}
            </div>
            <Progress 
              value={progress} 
              className="h-2"
              data-testid="form-progress"
            />
          </div>
        )}

        {/* Step Navigation */}
        {showStepNavigation && totalSteps > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {steps.map((step, index) => {
              const isCompleted = isStepCompleted(index);
              const isValidated = isStepValidated(index);
              const isCurrent = index === currentStep;
              const canNavigate = canNavigateToStep(index);
              const isLoading = loadingStep === index;

              return (
                <button
                  key={step.id}
                  onClick={() => canNavigate && goToStep(index)}
                  disabled={!canNavigate || isLoading}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all",
                    "min-w-max",
                    isCurrent && "bg-primary text-primary-foreground",
                    !isCurrent && isCompleted && "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400",
                    !isCurrent && !isCompleted && canNavigate && "bg-muted text-muted-foreground hover:bg-muted/80",
                    !canNavigate && "opacity-50 cursor-not-allowed"
                  )}
                  data-testid={`step-nav-${index}`}
                >
                  {showStepNumbers && (
                    <span className={cn(
                      "flex items-center justify-center w-5 h-5 rounded-full text-xs",
                      isCurrent && "bg-primary-foreground text-primary",
                      !isCurrent && isCompleted && "bg-green-600 text-white",
                      !isCurrent && !isCompleted && "bg-background text-foreground"
                    )}>
                      {isLoading ? (
                        <div className="animate-spin w-3 h-3 border border-current border-t-transparent rounded-full" />
                      ) : isCompleted ? (
                        <Check className="w-3 h-3" />
                      ) : (
                        index + 1
                      )}
                    </span>
                  )}
                  <span className="hidden sm:inline">{step.title}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Current Step Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                {currentStepData.title}
                {currentStepData.isOptional && (
                  <Badge variant="secondary" className="text-xs">
                    Opcional
                  </Badge>
                )}
              </CardTitle>
              {currentStepData.description && (
                <p className="text-muted-foreground mt-1">
                  {currentStepData.description}
                </p>
              )}
            </div>
            
            {autoSave && isDirty && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleManualSave}
                className="flex items-center gap-1"
                data-testid="manual-save-btn"
              >
                <Save className="h-4 w-4" />
                {saveButtonText}
              </Button>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Step Content */}
          <div className={cn(
            "transition-all duration-300",
            isValidating && "opacity-50 pointer-events-none"
          )}>
            {currentStepData.content}
          </div>

          {/* Validation Feedback */}
          {isValidating && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <div className="animate-spin w-4 h-4 border border-current border-t-transparent rounded-full" />
              <span className="text-sm">Validando...</span>
            </div>
          )}

          {/* Action Buttons */}
          {showActionButtons && (
            <div className="flex items-center justify-between pt-4 border-t">
              <Button
                variant="outline"
                onClick={goToPrevious}
                disabled={currentStep === 0}
                className="flex items-center gap-2"
                data-testid="prev-step-btn"
              >
                <ChevronLeft className="h-4 w-4" />
                {prevButtonText}
              </Button>

              <div className="flex items-center gap-2">
                {currentStepData.isOptional && (
                  <Button
                    variant="ghost"
                    onClick={goToNext}
                    disabled={isValidating}
                    data-testid="skip-step-btn"
                  >
                    Saltar
                  </Button>
                )}
                
                <Button
                  onClick={goToNext}
                  disabled={isValidating}
                  className="flex items-center gap-2"
                  data-testid="next-step-btn"
                >
                  {currentStep === totalSteps - 1 ? submitButtonText : nextButtonText}
                  {currentStep < totalSteps - 1 && <ChevronRight className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Keyboard Shortcuts Help */}
      <div className="text-xs text-muted-foreground text-center space-y-1">
        <p>Atajos de teclado: Ctrl + ← / → para navegar, Ctrl + S para guardar</p>
      </div>
    </div>
  );
}

export default MultiStepForm;