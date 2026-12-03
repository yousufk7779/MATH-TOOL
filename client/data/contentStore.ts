/**
 * Loads chapter content on demand from the compressed files in assets/content
 * (built by scripts/build-content.ts). Nothing of the content is in the JS bundle:
 * a chapter is read, inflated and parsed only when it is opened, then kept in memory.
 */
import { useEffect, useState } from "react";
import { Platform } from "react-native";
import { Asset } from "expo-asset";
import { File } from "expo-file-system";
import { inflate } from "pako";
import type { ChapterContent } from "./types";
import { CONTENT_ASSETS } from "./contentAssets";

const cache = new Map<string, ChapterContent>();
const pending = new Map<string, Promise<ChapterContent | undefined>>();

export function hasChapterContent(chapterId: string): boolean {
  return chapterId in CONTENT_ASSETS;
}

/** Already-loaded chapter, or undefined (never triggers a load) */
export function getCachedChapterContent(
  chapterId: string,
): ChapterContent | undefined {
  return cache.get(chapterId);
}

/** Read and inflate one of the compressed files in assets/content */
export async function readCompressedAsset(mod: number): Promise<string> {
  const asset = Asset.fromModule(mod);
  // web preview (development only): the file is served by the bundler
  if (Platform.OS === "web") {
    const res = await fetch(asset.uri);
    return inflate(new Uint8Array(await res.arrayBuffer()), { to: "string" });
  }
  if (!asset.localUri) await asset.downloadAsync();
  const bytes = await new File(asset.localUri || asset.uri).bytes();
  return inflate(bytes, { to: "string" });
}

async function readChapter(
  chapterId: string,
): Promise<ChapterContent | undefined> {
  const mod = CONTENT_ASSETS[chapterId];
  if (mod == null) return undefined;
  const data = JSON.parse(await readCompressedAsset(mod)) as ChapterContent;
  cache.set(chapterId, data);
  return data;
}

export function loadChapterContent(
  chapterId: string,
): Promise<ChapterContent | undefined> {
  const hit = cache.get(chapterId);
  if (hit) return Promise.resolve(hit);
  let p = pending.get(chapterId);
  if (!p) {
    p = readChapter(chapterId)
      .catch((err) => {
        console.warn("[contentStore] failed to load " + chapterId + ":", err);
        return undefined;
      })
      .finally(() => pending.delete(chapterId));
    pending.set(chapterId, p);
  }
  return p;
}

/** React hook: { loading, data } for a chapter; instant when it is already in memory */
export function useChapterContent(chapterId: string): {
  loading: boolean;
  data: ChapterContent | undefined;
} {
  const [state, setState] = useState(() => {
    const data = cache.get(chapterId);
    return {
      id: chapterId,
      loading: !data && hasChapterContent(chapterId),
      data,
    };
  });
  useEffect(() => {
    if (state.id === chapterId && !state.loading) return;
    let alive = true;
    const cached = cache.get(chapterId);
    if (cached) {
      setState({ id: chapterId, loading: false, data: cached });
      return;
    }
    setState({
      id: chapterId,
      loading: hasChapterContent(chapterId),
      data: undefined,
    });
    loadChapterContent(chapterId).then((data) => {
      if (alive) setState({ id: chapterId, loading: false, data });
    });
    return () => {
      alive = false;
    };
  }, [chapterId]); // eslint-disable-line react-hooks/exhaustive-deps
  return state.id === chapterId ? state : { loading: true, data: undefined };
}
