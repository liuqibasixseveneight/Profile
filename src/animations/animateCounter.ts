type AnimateCounterOptions = {
  duration?: number;
  delay?: number;
  onComplete?: () => void;
};

export const animateCounter = (
  element: HTMLParagraphElement | null,
  options: AnimateCounterOptions | number = {},
  delay?: number,
  onComplete?: () => void
): (() => void) => {
  if (!element) return () => {};

  const opts: AnimateCounterOptions =
    typeof options === 'number'
      ? { duration: options, delay, onComplete }
      : options;

  const duration = opts.duration ?? 5;
  const delayMs = opts.delay ?? 0;
  const completionCallback = opts.onComplete;

  element.textContent = '0%';

  const maxDuration = duration * 1000;
  const totalSteps = 100;
  let animationStartTime: number | null = null;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  let rafId: number | null = null;
  let currentStep = 0;
  let isComplete = false;

  const cleanup = () => {
    if (timeoutId) clearTimeout(timeoutId);
    if (rafId) cancelAnimationFrame(rafId);
    timeoutId = null;
    rafId = null;
  };

  const startAnimation = () => {
    animationStartTime = Date.now();

    const updateCounter = () => {
      if (!animationStartTime || isComplete) return;

      const elapsedTime = Date.now() - animationStartTime;
      const progress = Math.min(elapsedTime / maxDuration, 1);
      const targetStep = Math.min(
        Math.round(progress * totalSteps),
        totalSteps
      );

      if (targetStep > currentStep) {
        currentStep = targetStep;
        element.textContent = currentStep.toString() + '%';
      }

      if (progress >= 1 && !isComplete) {
        isComplete = true;
        currentStep = totalSteps;
        element.textContent = '100%';
        completionCallback?.();
        return;
      }

      rafId = requestAnimationFrame(updateCounter);
    };

    rafId = requestAnimationFrame(updateCounter);
  };

  if (delayMs > 0) {
    timeoutId = setTimeout(startAnimation, delayMs * 1000);
  } else {
    startAnimation();
  }

  return cleanup;
};
