<svelte:options runes={true} />

<script lang="ts">
  import { onMount } from 'svelte'
  import { Lang } from '../../store/lang'

  /**
   * DailyNomie 7 splash
   * A full-screen takeover that tells users that version 7 is out, and where to read how to move their data.
   * Closing it, or continuing in this version, brings it back in 4 days.
   */

  const MIGRATION_URL = 'https://www.dailynomie.com'

  let { onDismiss = () => {} } = $props<{ onDismiss?: () => void }>()

  const features = [
    Lang.t('v7-splash.feature-experiments', 'Experiments'),
    Lang.t('v7-splash.feature-blockly', 'A new Blockly experience'),
    Lang.t('v7-splash.feature-look', 'A fresh look and feel'),
    Lang.t('v7-splash.feature-color', 'A warm color theme'),
    Lang.t('v7-splash.feature-productivity', 'Multiple productivity enhancements'),
    Lang.t('v7-splash.feature-more', 'And much more'),
  ]

  const openMigrationGuide = () => {
    window.open(MIGRATION_URL, '_system')
  }

  const onKeydown = (evt: KeyboardEvent) => {
    if (evt.key === 'Escape') onDismiss()
  }

  let primaryButton: HTMLButtonElement | undefined = $state()
  onMount(() => {
    primaryButton?.focus()
  })
</script>

<svelte:window onkeydown={onKeydown} />

<section
  role="dialog"
  aria-modal="true"
  aria-labelledby="v7-splash-title"
  class="v7-splash"
>
  <button type="button" class="v7-splash-close" aria-label={Lang.t('general.close', 'Close')} onclick={onDismiss}>
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none" />
    </svg>
  </button>

  <div class="v7-splash-number" aria-hidden="true">7</div>
  <h1 id="v7-splash-title" class="v7-splash-title">{Lang.t('v7-splash.title', 'DailyNomie 7 is here')}</h1>
  <p class="v7-splash-intro">
    {Lang.t(
      'v7-splash.intro',
      'Your data moves over with a simple import. The steps are waiting for you at dailynomie.com.'
    )}
  </p>

  <h2 class="v7-splash-heading">{Lang.t('v7-splash.whats-new', "See what's new")}</h2>
  <ul class="v7-splash-list">
    {#each features as feature}
      <li><span class="v7-splash-dot" aria-hidden="true"></span>{feature}</li>
    {/each}
  </ul>

  <div class="v7-splash-spacer"></div>

  <button
    type="button"
    class="v7-splash-primary"
    bind:this={primaryButton}
    onclick={openMigrationGuide}
  >
    {Lang.t('v7-splash.migrate', "See what's new and how to migrate")}
  </button>
  <button type="button" class="v7-splash-secondary" onclick={onDismiss}>
    {Lang.t('v7-splash.continue', 'Continue in this version')}
  </button>
</section>

<style>
  .v7-splash {
    position: relative;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-height: 100vh;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    padding: 72px 28px 36px;
    background: #0f172a;
    color: #ffffff;
    font-family: system-ui, -apple-system, sans-serif;
  }
  .v7-splash-close {
    position: absolute;
    top: 12px;
    right: 12px;
    width: 44px;
    height: 44px;
    border: none;
    background: transparent;
    color: #cbd2d9;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .v7-splash-number {
    font-size: 88px;
    font-weight: 800;
    line-height: 1;
    color: #5bb8e8;
  }
  .v7-splash-title {
    margin: 20px 0 0;
    font-size: 30px;
    line-height: 1.15;
  }
  .v7-splash-intro {
    margin: 12px 0 0;
    font-size: 16px;
    line-height: 1.5;
    color: #cbd2d9;
  }
  .v7-splash-heading {
    margin: 24px 0 0;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #5bb8e8;
  }
  .v7-splash-list {
    margin: 12px 0 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 16px;
  }
  .v7-splash-list li {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .v7-splash-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #5bb8e8;
    flex-shrink: 0;
  }
  .v7-splash-spacer {
    flex: 1;
    min-height: 24px;
  }
  .v7-splash-primary {
    width: 100%;
    height: 56px;
    border: none;
    border-radius: 14px;
    background: #5bb8e8;
    color: #0f172a;
    font-size: 18px;
    font-weight: 800;
    cursor: pointer;
  }
  .v7-splash-secondary {
    margin-top: 12px;
    width: 100%;
    height: 48px;
    border: none;
    background: transparent;
    color: #cbd2d9;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
  }
</style>
