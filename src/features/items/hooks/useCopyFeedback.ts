import { useCallback, useEffect, useRef, useState } from "react";

export function useCopyFeedback() {
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const showCopyFeedback = useCallback((message: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setCopyFeedback(message);
    timeoutRef.current = setTimeout(() => setCopyFeedback(null), 1800);
  }, []);

  return { copyFeedback, showCopyFeedback };
}
