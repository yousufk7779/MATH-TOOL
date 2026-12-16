/**
 * NEW DESIGN settings, saved only on this phone (AsyncStorage). Nothing is uploaded.
 *  - design: "old" (capsule, default) | "new" (Chinar-style trial)
 *  - theme: "light" (default, owner 2026-12-16) | "dark"
 *  - profile: name + photo file (photo copied into the app's own folder)
 *  - lastClass: the class opened last (footer "My Class", Progress / Exam / Mistakes)
 */
import { useSyncExternalStore } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import type { ThemeMode } from "@/new-design/theme";

/** One saved setting. Plain object + methods; the React hooks are the top-level functions below. */
class Store<T> {
  private value: T;
  private loaded = false;
  private loading: Promise<T> | null = null;
  private listeners = new Set<() => void>();

  constructor(
    private key: string,
    initial: T,
  ) {
    this.value = initial;
  }

  private emit() {
    this.listeners.forEach((l) => l());
  }

  load = (): Promise<T> => {
    if (this.loaded) return Promise.resolve(this.value);
    if (!this.loading) {
      this.loading = AsyncStorage.getItem(this.key)
        .then((raw) => {
          if (raw != null && !this.loaded) this.value = JSON.parse(raw) as T;
        })
        .catch(() => {})
        .then(() => {
          this.loaded = true;
          this.emit();
          return this.value;
        });
    }
    return this.loading;
  };

  set = (v: T) => {
    this.loaded = true;
    this.value = v;
    this.emit();
    AsyncStorage.setItem(this.key, JSON.stringify(v)).catch(() => {});
  };

  get = (): T => this.value;
  /** the value, or undefined until it has been read from the phone */
  getLoaded = (): T | undefined => (this.loaded ? this.value : undefined);

  subscribe = (l: () => void) => {
    this.listeners.add(l);
    this.load();
    return () => {
      this.listeners.delete(l);
    };
  };
}

/** the setting's value (its default until it has been read) */
export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get);
}

/** the setting's value, or undefined until it has been read */
export function useStoreLoaded<T>(store: Store<T>): T | undefined {
  return useSyncExternalStore(store.subscribe, store.getLoaded);
}

export type DesignMode = "old" | "new";
export const designStore = new Store<DesignMode>(
  "@jiguu_design_mode_v1",
  "old",
);
/** changes part of the profile, after the saved profile has been read (never overwrites it) */
export async function updateProfile(
  patch: Partial<{ name: string; photo?: string }>,
) {
  const cur = await profileStore.load();
  profileStore.set({ ...cur, ...patch });
}

/** the chapter opened last in each class: { "Class 10": { id, name } } (Continue Reading tile) */
export const lastChapterStore = new Store<
  Record<string, { id: string; name: string }>
>("@jiguu_nd_last_chapter_v1", {});
// v2: the default changed to light, so earlier saved choices start again from light
export const themeStore = new Store<ThemeMode>("@jiguu_nd_theme_v2", "light");
export const profileStore = new Store<{ name: string; photo?: string }>(
  "@jiguu_nd_profile_v1",
  { name: "" },
);
export const lastClassStore = new Store<string>("@jiguu_nd_last_class_v1", "");

/** App.tsx: "old" / "new", or undefined for the first few ms while the setting is read */
export const useDesignMode = () => useStoreLoaded(designStore);
export const setDesignMode = (m: DesignMode) => designStore.set(m);
