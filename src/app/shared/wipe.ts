import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TransitionService } from '../core/transition.service';

/** Barrido diagonal blanco / cian / azul que tapa el cambio de pantalla. */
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
    <i class="w w3"></i>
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
      background: var(--cyan);
    }

    .w3 {
      background: #1a36e0;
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
  `,
})
export class Wipe {
  protected readonly phase = inject(TransitionService).phase;
}
