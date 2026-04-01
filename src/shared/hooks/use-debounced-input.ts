"use client";

import { useEffect, useState } from "react";
import { FILTER_DEBOUNCE_MS } from "@/shared/constants/filter/filter.constants";

type UseDebouncedInputOptions = {
  delay?: number;
  onDebouncedChange: (value: string) => void;
  value: string;
};

export function useDebouncedInput({
  delay = FILTER_DEBOUNCE_MS,
  onDebouncedChange,
  value,
}: UseDebouncedInputOptions) {
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      onDebouncedChange(inputValue);
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [delay, inputValue, onDebouncedChange]);

  return {
    inputValue,
    setInputValue,
  };
}
