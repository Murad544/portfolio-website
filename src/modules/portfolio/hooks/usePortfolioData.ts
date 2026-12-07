"use client";

import { useCallback, useEffect, useState } from "react";
import { portfolioApi } from "@/shared/api-client";
import { DEFAULT_PORTFOLIO } from "@/shared/constants";
import type { IPortfolioData } from "@/shared/types";

interface IPortfolioCacheState {
  data: IPortfolioData;
  source: "server" | "cache";
  isLoading: boolean;
  hasFetched: boolean;
  error: string | null;
}

let cacheState: IPortfolioCacheState = {
  data: DEFAULT_PORTFOLIO,
  source: "cache",
  isLoading: false,
  hasFetched: false,
  error: null,
};

const listeners = new Set<() => void>();
let inFlightPromise: Promise<void> | null = null;

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

async function fetchPortfolioOnce(force = false) {
  if (inFlightPromise && !force) return inFlightPromise;
  cacheState = { ...cacheState, isLoading: true, error: null };
  notify();

  inFlightPromise = portfolioApi
    .getPortfolio()
    .then(({ data, source }) => {
      cacheState = {
        data,
        source,
        isLoading: false,
        hasFetched: true,
        error: null,
      };
      notify();
    })
    .catch((err: unknown) => {
      cacheState = {
        ...cacheState,
        isLoading: false,
        hasFetched: true,
        error: err instanceof Error ? err.message : "Failed to load portfolio",
      };
      notify();
    })
    .finally(() => {
      inFlightPromise = null;
    });

  return inFlightPromise;
}

export function setPortfolioCacheData(data: IPortfolioData) {
  cacheState = {
    ...cacheState,
    data,
    source: "server",
    hasFetched: true,
    error: null,
  };
  notify();
}

export function hydratePortfolioCache(data: IPortfolioData) {
  if (!cacheState.hasFetched) {
    cacheState = {
      ...cacheState,
      data,
      source: "server",
      hasFetched: true,
      error: null,
    };
  }
}

export function usePortfolioData() {
  const [snapshot, setSnapshot] = useState<IPortfolioCacheState>(cacheState);

  useEffect(() => {
    const update = () => setSnapshot({ ...cacheState });
    listeners.add(update);
    if (!cacheState.hasFetched && !inFlightPromise) {
      void fetchPortfolioOnce(false);
    }
    return () => {
      listeners.delete(update);
    };
  }, []);

  const refresh = useCallback(async () => {
    await fetchPortfolioOnce(true);
  }, []);

  const savePortfolio = useCallback(async (nextData: IPortfolioData) => {
    const saved = await portfolioApi.savePortfolio(nextData);
    setPortfolioCacheData(saved);
    return saved;
  }, []);

  const resetPortfolio = useCallback(async () => {
    const saved = await portfolioApi.resetPortfolio();
    setPortfolioCacheData(saved);
    return saved;
  }, []);

  return {
    portfolio: snapshot.data,
    source: snapshot.source,
    isLoading: snapshot.isLoading,
    error: snapshot.error,
    refresh,
    savePortfolio,
    resetPortfolio,
  };
}
