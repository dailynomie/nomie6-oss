import { get } from 'svelte/store'
import { BackdropStore2, closeModal, openModal } from '../../components/backdrop/BackdropStore2'
import V7Splash from './v7-splash.svelte'
import { nextV7SplashTime, shouldShowV7Splash } from './v7-splash-rules'

export const V7_SPLASH_ID = 'v7-splash'
const STORAGE_KEY = 'v7-splash-next-at'
const WAIT_FOR_SCREEN_MS = 2000
// The backup notice is due 4 seconds after the first page loads, so the splash waits past that
const FIRST_CHECK_DELAY_MS = 5000

/**
 * When the splash may next open, as stored on this device. 0 when it has never been closed.
 */
const readNextAt = (): number => {
  try {
    return Number(localStorage.getItem(STORAGE_KEY)) || 0
  } catch (e) {
    return 0
  }
}

const writeNextAt = (time: number) => {
  try {
    localStorage.setItem(STORAGE_KEY, `${time}`)
  } catch (e) {
    // Storage is unavailable: the splash may show again on the next start
  }
}

/**
 * Close the splash for now. It returns 4 days later, on a start of the app.
 */
export const dismissV7Splash = () => {
  writeNextAt(nextV7SplashTime(Date.now()))
  closeModal(V7_SPLASH_ID)
}

const openSplash = () => {
  openModal({
    id: V7_SPLASH_ID,
    position: 'real-fullscreen',
    component: V7Splash,
    componentProps: {
      id: V7_SPLASH_ID,
      onDismiss: dismissV7Splash,
    },
  })
}

let started = false

/**
 * Call once after the app has booted. Opens the splash when it is due.
 * If another dialog is open (such as the backup notice), the splash waits until the screen is free.
 */
export const startV7Splash = () => {
  if (started) return
  started = true

  const tryShow = () => {
    if (!shouldShowV7Splash(Date.now(), readNextAt())) return
    if (get(BackdropStore2).length > 0) {
      setTimeout(tryShow, WAIT_FOR_SCREEN_MS)
      return
    }
    openSplash()
  }

  setTimeout(tryShow, FIRST_CHECK_DELAY_MS)
}
