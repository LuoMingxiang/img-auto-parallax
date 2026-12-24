import type { WritableComputedRef } from 'vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

export function useHeroAutoplay(): WritableComputedRef<boolean> {
  const autoplay = ref(true)
  const reducedMotion = ref(true)
  let cleanup: (() => void) | undefined

  onMounted(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const update = (): void => {
      reducedMotion.value = media.matches
    }
    update()
    media.addEventListener('change', update)
    cleanup = () => media.removeEventListener('change', update)
  })
  onBeforeUnmount(() => cleanup?.())

  // System preferences gate rotation without overwriting a user's stop action.
  return computed({
    get: () => autoplay.value && !reducedMotion.value,
    set: (playing: boolean) => { autoplay.value = playing },
  })
}
