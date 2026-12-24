import type { App, WritableComputedRef } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createApp } from 'vue'
import { useHeroAutoplay } from '../src/composables/heroAutoplay'

let app: App | undefined
let host: HTMLElement | undefined

afterEach(() => {
  app?.unmount()
  app = undefined
  host?.remove()
  vi.unstubAllGlobals()
})

function mountAutoplay(initialReduce: boolean) {
  const media = Object.assign(new EventTarget(), { matches: initialReduce })
  const remove = vi.spyOn(media, 'removeEventListener')
  vi.stubGlobal('matchMedia', vi.fn(() => media))
  let playing!: WritableComputedRef<boolean>
  app = createApp({
    setup() {
      playing = useHeroAutoplay()
      return () => null
    },
  })
  host = document.createElement('div')
  document.body.append(host)
  app.mount(host)
  return {
    playing,
    remove,
    change(reduce: boolean) {
      media.matches = reduce
      media.dispatchEvent(new Event('change'))
    },
  }
}

describe('homepage hero autoplay', () => {
  it('starts by default and stops immediately when reduced motion changes', () => {
    const { playing, change } = mountAutoplay(false)
    expect(playing.value).toBe(true)
    change(true)
    expect(playing.value).toBe(false)
    change(false)
    expect(playing.value).toBe(true)
  })

  it('does not start when opened with reduced motion', () => {
    const { playing, change } = mountAutoplay(true)
    expect(playing.value).toBe(false)
    change(false)
    expect(playing.value).toBe(true)
  })

  it('preserves a user stop across system preference changes', () => {
    const { playing, change } = mountAutoplay(false)
    playing.value = false
    change(true)
    change(false)
    expect(playing.value).toBe(false)
  })

  it('removes its media listener when the homepage unmounts', () => {
    const { playing, change, remove } = mountAutoplay(false)
    app!.unmount()
    app = undefined
    expect(remove).toHaveBeenCalledWith('change', expect.any(Function))
    change(true)
    expect(playing.value).toBe(true)
  })
})
