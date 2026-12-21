import { ChangeDetectionStrategy, Component } from '@angular/core';
import { STUDIES } from '../../data/portfolio';
import { SectionShell } from '../../shared/section-shell';

@Component({
  selector: 'app-education',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionShell],
  template: `
    <app-section-shell sectionId="educacion">
      <ol class="timeline">
        @for (s of studies; track s.title; let i = $index) {
          <li class="entry" [style.--i]="i" [class.is-latest]="i === 0">
            <div class="years" aria-hidden="true">
              <span class="y-from">{{ s.from }}</span>
              <span class="y-arrow"></span>
              <span class="y-to">{{ s.to }}</span>
            </div>
            <article class="card">
              <span class="card-shadow" aria-hidden="true"></span>
              <div class="card-body">
                <span class="p-tag">{{ s.kind }}</span>
                <p class="card-years">{{ s.from }} – {{ s.to }}</p>
                <h2 class="card-short">{{ s.short }}</h2>
                <p class="card-title">{{ s.title }}</p>
                <p class="card-school">
                  <span class="pin" aria-hidden="true"></span>
                  {{ s.school }}
                </p>
              </div>
            </article>
          </li>
        }
      </ol>
    </app-section-shell>
  `,
  styles: `
    :host {
      display: block;
    }

    .timeline {
      position: relative;
      display: grid;
      gap: clamp(1.6rem, 4vw, 3rem);
      max-width: 62rem;
    }

    /* Línea vertical en diagonal */
    .timeline::before {
      content: '';
      position: absolute;
      top: 1rem;
      bottom: 1rem;
      left: clamp(6.6rem, 15vw, 11.4rem);
      width: 6px;
      background: repeating-linear-gradient(to bottom, var(--red) 0 18px, transparent 18px 28px);
      transform: skewX(-8deg);
      animation: line-in 0.9s var(--ease-out) 0.2s both;
      transform-origin: top;
    }

    .entry {
      display: grid;
      grid-template-columns: clamp(5.5rem, 13vw, 10rem) minmax(0, 1fr);
      gap: clamp(1.6rem, 4vw, 3.4rem);
      align-items: center;
      margin-left: calc(var(--i) * clamp(0rem, 3vw, 3rem));
      animation: entry-in 0.6s var(--ease-snap) calc(0.35s + var(--i) * 160ms) both;
    }

    /* --- Años gigantes --- */
    .years {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      font-family: var(--font-display);
      line-height: 0.9;
      transform: rotate(-6deg);
    }

    .y-from {
      font-size: clamp(2.4rem, 5.4vw, 4.2rem);
      color: transparent;
      -webkit-text-stroke: 2px var(--white);
    }

    .y-arrow {
      width: 1.2rem;
      height: 1rem;
      margin: 0.2rem 0.6rem;
      background: var(--red);
      clip-path: polygon(0 0, 100% 0, 50% 100%);
    }

    .y-to {
      font-size: clamp(2.8rem, 6.4vw, 5rem);
      color: var(--white);
    }

    .is-latest .y-to {
      color: var(--red);
    }

    /* --- Tarjeta --- */
    .card {
      position: relative;
      isolation: isolate;
    }

    .card-shadow {
      position: absolute;
      inset: 0;
      z-index: -1;
      background: var(--red);
      clip-path: polygon(0 4%, 100% 0, 98% 100%, 2% 94%);
      transform: translate(12px, 12px);
      transition: transform 0.25s var(--ease-snap);
    }

    .card-body {
      position: relative;
      padding: 1.2rem 1.6rem 1.3rem;
      color: var(--black);
      background: var(--paper);
      clip-path: polygon(0 4%, 100% 0, 98% 100%, 2% 94%);
      transition: transform 0.25s var(--ease-snap);
    }

    .card:hover .card-body {
      transform: translate(-4px, -4px) rotate(-0.6deg);
    }

    .card:hover .card-shadow {
      transform: translate(16px, 16px);
    }

    .card-years {
      position: absolute;
      top: 1rem;
      right: 1.6rem;
      font-family: var(--font-heavy);
      font-size: 0.85rem;
      color: var(--red);
    }

    .card-short {
      margin-top: 0.5rem;
      font-family: var(--font-display);
      font-size: clamp(2.2rem, 4.6vw, 3.4rem);
      font-weight: 400;
      line-height: 1;
      text-transform: uppercase;
    }

    .card-title {
      margin-top: 0.2rem;
      font-weight: 700;
      font-size: clamp(1.1rem, 1.8vw, 1.3rem);
      line-height: 1.25;
    }

    .card-school {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      margin-top: 0.7rem;
      padding: 0.15rem 1rem 0.1rem 0.6rem;
      font-family: var(--font-display);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--white);
      background: var(--black);
      clip-path: var(--slash);
    }

    .pin {
      width: 0.7rem;
      height: 0.7rem;
      background: var(--red);
      clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);
    }

    @keyframes line-in {
      from {
        transform: skewX(-8deg) scaleY(0);
      }
    }

    @keyframes entry-in {
      from {
        opacity: 0;
        transform: translateX(90px) rotate(2deg);
      }
    }

    @media (max-width: 640px) {
      .timeline::before {
        display: none;
      }

      .entry {
        grid-template-columns: minmax(0, 1fr);
        gap: 0.6rem;
        margin-left: 0;
      }

      .years {
        flex-direction: row;
        align-items: baseline;
        gap: 0.6rem;
        transform: rotate(-3deg);
      }

      .y-arrow {
        transform: rotate(-90deg);
      }
    }
  `,
})
export class Education {
  protected readonly studies = STUDIES;
}
