import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Fondo fijo animado: rayos giratorios, trama de puntos y franjas en diagonal.
 * En el menú es rojo; en las secciones, negro con acentos rojos.
 */
@Component({
  selector: 'app-backdrop',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[class.is-menu]': 'mode() === "menu"',
    '[class.is-section]': 'mode() === "section"',
  },
  template: `
    <div class="burst-pos"><div class="burst"></div></div>
    <div class="dots"></div>
    <div class="slab s1"></div>
    <div class="slab s2"></div>
    <div class="slab s3"></div>
    <div class="slab s4"></div>
    @for (p of particles; track $index) {
      <i class="shard" [style.--x]="p.x + '%'" [style.--t]="p.t + 's'" [style.--k]="p.k" [style.--dl]="p.d + 's'"></i>
    }
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      z-index: 0;
      overflow: hidden;
      pointer-events: none;
      background: var(--red);
      transition: background-color 0.6s var(--ease-out);
    }

    :host(.is-section) {
      background: #0d0c0c;
    }

    /* --- Rayos --- */
    .burst-pos {
      position: absolute;
      left: 26%;
      top: 64%;
      width: 0;
      height: 0;
      transition: left 1s var(--ease-out), top 1s var(--ease-out);
    }

    :host(.is-section) .burst-pos {
      left: 92%;
      top: 8%;
    }

    .burst {
      position: absolute;
      width: 220vmax;
      height: 220vmax;
      left: -110vmax;
      top: -110vmax;
      border-radius: 50%;
      background: repeating-conic-gradient(from 0deg, rgba(0, 0, 0, 0.2) 0deg 6deg, transparent 6deg 17deg);
      animation: spin 120s linear infinite;
      will-change: transform;
    }

    :host(.is-section) .burst {
      background: repeating-conic-gradient(from 0deg, rgba(229, 20, 27, 0.13) 0deg 6deg, transparent 6deg 17deg);
    }

    /* --- Trama de puntos --- */
    .dots {
      position: absolute;
      inset: 0;
      background-image: radial-gradient(circle, rgba(0, 0, 0, 0.42) 1.3px, transparent 1.9px);
      background-size: 11px 11px;
      -webkit-mask-image: linear-gradient(200deg, #000 0%, transparent 45%);
      mask-image: linear-gradient(200deg, #000 0%, transparent 45%);
    }

    :host(.is-section) .dots {
      background-image: radial-gradient(circle, rgba(229, 20, 27, 0.38) 1.3px, transparent 1.9px);
      -webkit-mask-image: linear-gradient(20deg, #000 0%, transparent 40%);
      mask-image: linear-gradient(20deg, #000 0%, transparent 40%);
    }

    /* --- Franjas --- */
    .slab {
      position: absolute;
      inset: 0;
      transition:
        clip-path 0.9s var(--ease-out),
        background-color 0.6s var(--ease-out);
    }

    .s1 {
      background: var(--black);
      clip-path: polygon(0 50%, 54% 100%, 0 100%, 0 100%);
    }

    .s2 {
      background: var(--black);
      clip-path: polygon(63% 0, 69% 0, 100% 36%, 100% 47%);
    }

    .s3 {
      background: var(--white);
      clip-path: polygon(0 45%, 59% 100%, 57.5% 100%, 0 47.2%);
    }

    .s4 {
      background: var(--black);
      clip-path: polygon(72% 0, 73.2% 0, 100% 28%, 100% 30%);
    }

    :host(.is-section) {
      .s1 {
        background: var(--red);
        clip-path: polygon(96% 0, 100% 0, 100% 100%, 87% 100%);
      }

      .s2 {
        background: var(--red-deep);
        clip-path: polygon(0 88%, 22% 100%, 0 100%, 0 100%);
      }

      .s3 {
        background: var(--white);
        clip-path: polygon(98.4% 0, 99% 0, 90% 100%, 89.4% 100%);
      }

      .s4 {
        background: var(--red);
        clip-path: polygon(0 4%, 18% 0, 18.6% 0, 0 5.2%);
      }
    }

    /* --- Esquirlas flotando --- */
    .shard {
      position: absolute;
      bottom: -40px;
      left: var(--x);
      width: calc(18px * var(--k));
      height: calc(26px * var(--k));
      background: var(--black);
      clip-path: polygon(50% 0, 100% 100%, 0 70%);
      opacity: 0.55;
      animation: rise var(--t) linear var(--dl) infinite;
    }

    .shard:nth-of-type(3n) {
      background: var(--white);
    }

    :host(.is-section) .shard {
      background: var(--red);
      opacity: 0.4;
    }

    :host(.is-section) .shard:nth-of-type(3n) {
      background: var(--white);
      opacity: 0.25;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    @keyframes rise {
      0% {
        transform: translateY(0) rotate(0deg);
      }
      100% {
        transform: translateY(-115vh) rotate(540deg);
      }
    }
  `,
})
export class Backdrop {
  readonly mode = input<'menu' | 'section'>('menu');

  protected readonly particles = [
    { x: 8, t: 19, k: 0.8, d: -3 },
    { x: 21, t: 26, k: 1.2, d: -14 },
    { x: 37, t: 22, k: 0.6, d: -8 },
    { x: 49, t: 30, k: 1, d: -20 },
    { x: 63, t: 18, k: 0.7, d: -5 },
    { x: 77, t: 24, k: 1.3, d: -11 },
    { x: 88, t: 28, k: 0.9, d: -17 },
    { x: 95, t: 21, k: 0.6, d: -1 },
  ];
}
