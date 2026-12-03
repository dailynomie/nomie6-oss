import { describe, it, expect } from 'vitest'
import {
  V7_SPLASH_FROM,
  V7_SPLASH_REMIND_MS,
  nextV7SplashTime,
  shouldShowV7Splash,
} from './v7-splash-rules'

const DAY = 24 * 60 * 60 * 1000

describe('DailyNomie 7 splash rules', () => {
  it('starts on 5 January 2027 (local time)', () => {
    expect(V7_SPLASH_FROM).toBe(new Date(2027, 0, 5).getTime())
  })

  it('does not show before the start date', () => {
    expect(shouldShowV7Splash(V7_SPLASH_FROM - 1, 0)).toBe(false)
  })

  it('shows from the start date for a user who never closed it', () => {
    expect(shouldShowV7Splash(V7_SPLASH_FROM, 0)).toBe(true)
  })

  it('does not show again until 4 days after it was closed', () => {
    const closedAt = V7_SPLASH_FROM + DAY
    const nextAt = nextV7SplashTime(closedAt)
    expect(nextAt - closedAt).toBe(4 * DAY)
    expect(V7_SPLASH_REMIND_MS).toBe(4 * DAY)
    expect(shouldShowV7Splash(nextAt - 1, nextAt)).toBe(false)
    expect(shouldShowV7Splash(nextAt, nextAt)).toBe(true)
  })

  it('shows again after 4 days have passed', () => {
    const closedAt = V7_SPLASH_FROM
    const nextAt = nextV7SplashTime(closedAt)
    expect(shouldShowV7Splash(closedAt + 5 * DAY, nextAt)).toBe(true)
  })
})
