import { useState, useRef, useCallback, useEffect } from 'react';

export interface UseAsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  isFetching: boolean;
}

export interface UseAsyncOptions {
  enabled?: boolean;
  retryCount?: number;
  retryDelay?: number;
  minLoadingTime?: number;
  debounceDelay?: number;
}

const DEFAULT_OPTIONS: Required<UseAsyncOptions> = {
  enabled: true,
  retryCount: 0,
  retryDelay: 1000,
  minLoadingTime: 300,
  debounceDelay: 0,
};

export function useAsync<T>(
  fetcher: (signal?: AbortSignal) => Promise<T>,
  options: UseAsyncOptions = {}
) {
  const mergedOptions = { ...DEFAULT_OPTIONS, ...options };
  
  const [state, setState] = useState<UseAsyncState<T>>({
    data: null,
    loading: true,
    error: null,
    isFetching: true,
  });

  const abortControllerRef = useRef<AbortController | null>(null);
  const isMountedRef = useRef(true);
  const isFetchingRef = useRef(false);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const retryCountRef = useRef(0);
  const fetcherRef = useRef(fetcher);
  const optionsRef = useRef(mergedOptions);

  useEffect(() => {
    fetcherRef.current = fetcher;
  }, [fetcher]);

  useEffect(() => {
    optionsRef.current = mergedOptions;
  }, [mergedOptions]);

  useEffect(() => {
    isMountedRef.current = true;
    
    return () => {
      isMountedRef.current = false;
      abortControllerRef.current?.abort();
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  const execute = useCallback(async () => {
    const { debounceDelay, minLoadingTime, retryCount, retryDelay } = optionsRef.current;
    
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    const executeRequest = async (): Promise<T> => {
      if (isFetchingRef.current) {
        console.warn('Request already in progress, skipping duplicate');
        throw new Error('REQUEST_IN_PROGRESS');
      }

      isFetchingRef.current = true;

      if (isMountedRef.current) {
        setState(prev => ({
          ...prev,
          loading: true,
          isFetching: true,
          error: null,
        }));
      }

      abortControllerRef.current?.abort();
      abortControllerRef.current = new AbortController();
      const signal = abortControllerRef.current.signal;

      const startTime = Date.now();

      try {
        const data = await fetcherRef.current(signal);
        
        const elapsed = Date.now() - startTime;
        if (elapsed < minLoadingTime) {
          await new Promise(resolve => setTimeout(resolve, minLoadingTime - elapsed));
        }

        if (signal.aborted) {
          throw new DOMException('Aborted', 'AbortError');
        }

        if (isMountedRef.current) {
          setState({
            data,
            loading: false,
            error: null,
            isFetching: false,
          });
        }

        retryCountRef.current = 0;
        isFetchingRef.current = false;
        return data;

      } catch (error) {
        isFetchingRef.current = false;

        if (error instanceof Error && error.name === 'AbortError') {
          if (isMountedRef.current) {
            setState(prev => ({
              ...prev,
              isFetching: false,
            }));
          }
          throw error;
        }

        if (error instanceof Error && error.message === 'REQUEST_IN_PROGRESS') {
          throw error;
        }

        retryCountRef.current += 1;
        if (retryCountRef.current <= retryCount) {
          if (isMountedRef.current) {
            setState(prev => ({
              ...prev,
              error: `请求失败，正在重试 (${retryCountRef.current}/${retryCount + 1})...`,
            }));
          }
          
          await new Promise(resolve => setTimeout(resolve, retryDelay));
          return executeRequest();
        }

        const errorMessage = error instanceof Error 
          ? error.message 
          : '未知错误';

        if (isMountedRef.current) {
          setState(prev => ({
            ...prev,
            loading: false,
            isFetching: false,
            error: errorMessage,
          }));
        }

        throw error;
      }
    };

    if (debounceDelay > 0) {
      return new Promise<T>((resolve, reject) => {
        debounceTimerRef.current = setTimeout(() => {
          executeRequest().then(resolve).catch(reject);
        }, debounceDelay);
      });
    }

    return executeRequest();
  }, []);

  const mutate = useCallback((updater: (prevData: T | null) => T | null) => {
    setState(prev => {
      const newData = updater(prev.data);
      return {
        ...prev,
        data: newData,
      };
    });
  }, []);

  const reset = useCallback(() => {
    setState({
      data: null,
      loading: true,
      error: null,
      isFetching: false,
    });
    retryCountRef.current = 0;
  }, []);

  useEffect(() => {
    if (mergedOptions.enabled) {
      execute().catch(() => {});
    }
  }, [execute, mergedOptions.enabled]);

  return {
    ...state,
    refetch: execute,
    mutate,
    reset,
    cancel: useCallback(() => {
      abortControllerRef.current?.abort();
    }, []),
  };
}

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
