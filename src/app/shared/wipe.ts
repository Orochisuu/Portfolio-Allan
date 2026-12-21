import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TransitionService } from '../core/transition.service';

/** Barrido diagonal blanco / negro / rojo que tapa el cambio de pantalla. */
@Component({
  selector: 'app-wipe',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[attr.data-phase]': 'phase()',
  },
  template: `
    <i class="w w1"></i>
    <i class="w w2"></i>
    <i class="w w3"><b class="star"></b></i>
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      z-index: 100;
      overflow: hidden;
      pointer-events: none;
    }

    :host([data-phase='cover']),
    :host([data-phase='reveal']) {
      pointer-events: auto;
      cursor: progress;
    }

    .w {
      position: absolute;
      top: -10%;
      bottom: -10%;
      left: -40%;
      width: 180%;
      transform: translateX(-120%) skewX(-20deg);
    }

    .w1 {
      background: var(--white);
    }

    .w2 {
      background: var(--black);
    }

    .w3 {
      display: grid;
      place-items: center;
      background: var(--red);
    }

    .star {
      width: 34vmin;
      height: 34vmin;
      background: var(--black);
      transform: skewX(20deg);
      clip-path: polygon(50% 0, 61% 33%, 98% 22%, 70% 52%, 92% 88%, 52% 70%, 22% 100%, 30% 62%, 0 46%, 36% 36%);
    }

    :host([data-phase='cover']) .w {
      transform: translateX(0) skewX(-20deg);
      transition: transform 0.34s cubic-bezier(0.65, 0, 0.35, 1);
    }

    :host([data-phase='cover']) .w2 {
      transition-delay: 0.04s;
    }

    :host([data-phase='cover']) .w3 {
      transition-delay: 0.08s;
    }

    :host([data-phase='cover']) .star {
      animation: star-spin 0.5s var(--ease-snap) both;
    }

    :host([data-phase='reveal']) .w {
      transform: translateX(120%) skewX(-20deg);
      transition: transform 0.42s cubic-bezier(0.65, 0, 0.35, 1);
    }

    :host([data-phase='reveal']) .w2 {
      transition-delay: 0.05s;
    }

    :host([data-phase='reveal']) .w1 {
      transition-delay: 0.1s;
    }

    @keyframes star-spin {
      from {
        transform: skewX(20deg) scale(0.2) rotate(-120deg);
      }
      to {
        transform: skewX(20deg) scale(1) rotate(0deg);
      }
    }
  `,
})
export class Wipe {
  protected readonly phase = inject(TransitionService).phase;
}
