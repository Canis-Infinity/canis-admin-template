"use client"
import { useState, useSyncExternalStore } from "react"
import { useIsoLayoutEffect } from "@base-ui/utils/useIsoLayoutEffect"
import {
  Virtualizer,
  elementScroll,
  observeElementOffset,
  observeElementRect,
  type VirtualizerOptions,
  type PartialKeys,
} from "@tanstack/react-virtual"
type Options = PartialKeys<
  VirtualizerOptions<HTMLDivElement, Element>,
  "observeElementRect" | "observeElementOffset" | "scrollToFn"
>
function createWindowStore() {
  const listeners = new Set<() => void>()
  const virtualizer = new Virtualizer<HTMLDivElement, Element>({
    count: 0,
    getScrollElement: () => null,
    estimateSize: () => 0,
    observeElementRect,
    observeElementOffset,
    scrollToFn: elementScroll,
  })
  function readSnapshot() {
    return {
      items: virtualizer.getVirtualItems(),
      totalSize: virtualizer.getTotalSize(),
      scrollOffset: virtualizer.scrollOffset ?? 0,
      scrollDelta: 0,
      scrollRect: virtualizer.scrollRect,
      isScrolling: virtualizer.isScrolling,
    }
  }
  let snapshot = readSnapshot()
  const initialSnapshot = snapshot
  function publish() {
    const next = readSnapshot()
    if (
      next.items.length === snapshot.items.length &&
      next.items.every((item, index) => {
        const previous = snapshot.items[index]
        return (
          previous &&
          item.key === previous.key &&
          item.index === previous.index &&
          item.start === previous.start &&
          item.end === previous.end &&
          item.size === previous.size &&
          item.lane === previous.lane
        )
      }) &&
      next.totalSize === snapshot.totalSize &&
      next.scrollOffset === snapshot.scrollOffset &&
      next.scrollRect?.width === snapshot.scrollRect?.width &&
      next.scrollRect?.height === snapshot.scrollRect?.height &&
      next.isScrolling === snapshot.isScrolling
    )
      return
    next.scrollDelta = Math.abs(next.scrollOffset - snapshot.scrollOffset)
    snapshot = next
    listeners.forEach((listener) => listener())
  }
  return {
    virtualizer,
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initialSnapshot,
    update(options: Options) {
      virtualizer.setOptions({
        observeElementRect,
        observeElementOffset,
        scrollToFn: elementScroll,
        ...options,
        onChange(instance, sync) {
          options.onChange?.(instance, sync)
          publish()
        },
      })
      virtualizer._willUpdate()
      publish()
    },
    mount: () => virtualizer._didMount(),
  }
}
/** Exposes immutable render snapshots; imperative virtualizer methods stay outside memoized rendering. */
export function useVirtualWindow(options: Options) {
  const [store] = useState(createWindowStore)
  useIsoLayoutEffect(() => store.mount(), [store])
  useIsoLayoutEffect(() => {
    store.update(options)
  })
  const snapshot = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot
  )
  return { ...snapshot, virtualizer: store.virtualizer }
}
