"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import initialContent from "@/data/site-content.json";

export interface FeatureFlags {
  enableEcosystem?: boolean;
  enableDigitalPassport?: boolean;
  enableFounderDashboard?: boolean;
  enablePassportVerification?: boolean;
}

export type SiteContent = typeof initialContent & {
  featureFlags?: FeatureFlags;
};

interface ContentContextType {
  content: SiteContent;
  updateSection: (section: keyof SiteContent, data: any) => Promise<boolean>;
  refreshContent: () => Promise<void>;
  loading: boolean;
}

const ContentContext = createContext<ContentContextType>({
  content: initialContent,
  updateSection: async () => false,
  refreshContent: async () => {},
  loading: false,
});

const STORAGE_KEY = "mif_site_content_v4";
const STORAGE_TIME_KEY = "mif_site_content_updated_at_v4";

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [loading, setLoading] = useState(false);
  const lastFetchedAtRef = useRef<number>(0);

  // Hydrate cached updates cleanly on mount while removing stale v3 cache
  useEffect(() => {
    try {
      localStorage.removeItem("mif_site_content_v3");
      localStorage.removeItem("mif_site_content_updated_at_v3");
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && typeof parsed === "object") {
          setContent((prev) => ({ ...prev, ...parsed }));
        }
      }
    } catch {
      // ignore storage access issues
    }
  }, []);

  const fetchContent = useCallback(async (force = false) => {
    const now = Date.now();
    if (!force && now - lastFetchedAtRef.current < 3000) return;

    try {
      setLoading(true);
      lastFetchedAtRef.current = now;
      const res = await fetch("/api/admin/content", {
        cache: "no-store",
        headers: { "Cache-Control": "no-cache" },
      });
      const json = await res.json();
      if (json.success && json.data) {
        setContent(json.data);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(json.data));
          if (json.timestamp) {
            localStorage.setItem(STORAGE_TIME_KEY, json.timestamp.toString());
          }
        } catch {
          // ignore
        }
      }
    } catch (err) {
      console.warn("Failed to fetch dynamic content, using bundled fallback:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContent(true);

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setContent(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
    };

    const handleCustomChange = (e: any) => {
      if (e.detail) {
        setContent(e.detail);
      }
    };

    const handleVisibilityChange = () => {
      if (typeof document !== "undefined" && document.visibilityState === "visible") {
        fetchContent(false);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("mif_content_changed", handleCustomChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("mif_content_changed", handleCustomChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [fetchContent]);

  const updateSection = async (section: keyof SiteContent, data: any): Promise<boolean> => {
    const now = Date.now();
    const updated = {
      ...content,
      [section]: data,
    };
    setContent(updated);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      localStorage.setItem(STORAGE_TIME_KEY, now.toString());
      window.dispatchEvent(new CustomEvent("mif_content_changed", { detail: updated }));
    } catch {
      // ignore
    }

    try {
      const res = await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section, data, timestamp: now }),
      });
      const json = await res.json();
      if (json.success && json.data) {
        setContent(json.data);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(json.data));
          localStorage.setItem(STORAGE_TIME_KEY, now.toString());
        } catch {
          // ignore
        }
        return true;
      }
      return true;
    } catch (err) {
      console.error("Failed to update section on server, kept in local storage:", err);
      return true;
    }
  };

  return (
    <ContentContext.Provider
      value={{
        content,
        updateSection,
        refreshContent: () => fetchContent(true),
        loading,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(ContentContext);
}
