import { ChangeDetectionStrategy, Component, booleanAttribute, inject, input } from '@angular/core';
import { SoundService } from '../core/sound.service';

/** Píldora "Sonido" para activar / silenciar los efectos (también con la tecla M). */
@Component({
  selector: 'app-sound-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'onKey($event)',
    '[class.is-compact]': 'compact()',
  },
  template: `
    <button
      type="button"
      class="toggle"
      [class.is-off]="!sound.enabled()"
      [attr.aria-pressed]="sound.enabled()"
      [attr.title]="sound.enabled() ? 'Silenciar efectos (M)' : 'Activar efectos (M)'"
      (click)="sound.toggle()"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9.5h3.6L12.5 5v14l-4.9-4.5H4z" fill="currentColor" />
        @if (sound.enabled()) {
          <path d="M15.6 9a4 4 0 0 1 0 6M18.3 6.4a7.6 7.6 0 0 1 0 11.2" />
        } @else {
          <path d="M15.8 9.3l5 5.4M20.8 9.3l-5 5.4" />
        }
      </svg>
      <span class="label">Sonido</span>
      <kbd>M</kbd>
    </button>
  `,
  styles: `
    :host {
      display: inline-flex;
    }

    .toggle {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.3rem 0.5rem 0.3rem 0.75rem;
      border: 0;
      border-radius: 999px;
      font-family: var(--font-menu);
      font-weight: 800;
      font-style: italic;
      font-size: 1.35rem;
      line-height: 1;
      text-transform: uppercase;
      color: var(--white);
      background: rgb(var(--navy-rgb) / 0.9);
      transition:
        background-color 0.12s,
        color 0.12s;

      &:hover,
      &:focus-visible {
        outline: none;
        color: var(--black);
        background: var(--white);
      }

      &.is-off {
        color: rgb(255 255 255 / 0.6);

        &:hover,
        &:focus-visible {
          color: var(--black);
        }
      }
    }

    svg {
      width: 1.15em;
      height: 1.15em;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
    }

    kbd {
      font-size: 0.62em;
    }

    /* Solo el altavoz: en las secciones y en pantallas pequeñas */
    :host(.is-compact) {
      .label,
      kbd {
        display: none;
      }

      .toggle {
        padding: 0.3rem 0.45rem;
      }
    }

    @media (max-width: 900px), (pointer: coarse) {
      .label,
      kbd {
        display: none;
      }

      .toggle {
        padding: 0.4rem 0.6rem;
      }
    }
  `,
})
export class SoundToggle {
  protected readonly sound = inject(SoundService);

  /** Solo el icono, sin el texto "Sonido" ni la tecla. */
  readonly compact = input(false, { transform: booleanAttribute });

  protected onKey(event: KeyboardEvent): void {
    if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
    if (event.key !== 'm' && event.key !== 'M') return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
    this.sound.toggle();
  }
}
