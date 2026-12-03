/**
 * DailyNomie 7 splash: the timing rules, kept free of the UI and storage so they can be tested.
 */

// The splash opens from this moment (local time) on
export const V7_SPLASH_FROM = new Date(2027, 0, 5).getTime()

// After the splash is closed, it returns this long after the close
export const V7_SPLASH_REMIND_MS = 4 * 24 * 60 * 60 * 1000

/**
 * Should the splash open now?
 * @param now the current time in milliseconds
 * @param nextAt when the splash may next open (0 = never closed)
 */
export const shouldShowV7Splash = (now: number, nextAt: number): boolean => {
  return now >= V7_SPLASH_FROM && now >= nextAt
}

/**
 * The time the splash may next open, after it was closed at `now`
 */
export const nextV7SplashTime = (now: number): number => now + V7_SPLASH_REMIND_MS
