import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JOBS } from '../../data/portfolio';
import { SectionShell } from '../../shared/section-shell';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionShell],
  template: `
    <app-section-shell sectionId="experiencia">
      <ol class="list">
        @for (job of jobs; track job.company; let i = $index) {
          <li class="item" [style.--i]="i">
            <article class="p3-paper card">
              <span class="year" aria-hidden="true">{{ job.year }}</span>
              <span class="p3-chip period">{{ job.period }}</span>
              <h2 class="main">{{ job.company }}</h2>
              <p class="sub">
                {{ job.role }}
                @if (job.place) {
                  <span>· {{ job.place }}</span>
                }
              </p>

              <div class="rest">
                <ul class="tasks">
                  @for (task of job.tasks; track task) {
                    <li>{{ task }}</li>
                  }
                </ul>
                <ul class="stack" aria-label="Tecnologías">
                  @for (t of job.stack; track t) {
                    <li class="p3-chip">{{ t }}</li>
                  }
                </ul>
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

    .list {
      display: grid;
      gap: clamp(1.4rem, 3vw, 2.2rem);
      max-width: 64rem;
    }

    .item {
      animation: item-in 0.45s var(--ease-out) calc(0.15s + var(--i) * 120ms) both;
    }

    .card {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 0 clamp(1rem, 3vw, 2.4rem);
      padding: clamp(1.1rem, 2.4vw, 1.8rem) clamp(1.2rem, 2.8vw, 2.2rem);
      overflow: hidden;
    }

    /* Año gigante en negro, como el número de la pantalla de estadísticas */
    .year {
      grid-column: 2;
      grid-row: 1 / span 3;
      align-self: start;
      margin: -0.08em -0.06em 0 0;
      font-family: var(--font-title);
      font-weight: 900;
      font-style: italic;
      font-size: clamp(3.4rem, 8vw, 7rem);
      line-height: 0.85;
      letter-spacing: -0.04em;
      color: var(--black);
    }

    .item:not(:first-child) .year {
      color: var(--grey-title);
    }

    .period {
      justify-self: start;
    }

    .main {
      margin-top: 0.5rem;
      font-family: var(--font-title);
      font-weight: 900;
      font-style: italic;
      font-size: clamp(1.8rem, 3.6vw, 2.8rem);
      line-height: 1;
      letter-spacing: -0.02em;
      text-transform: uppercase;
      color: var(--black);
    }

    .sub {
      margin-top: 0.35rem;
      font-weight: 600;
      font-size: 1.08rem;
      color: var(--blue-ink);

      span {
        font-weight: 400;
        color: var(--text-dark);
      }
    }

    .rest {
      grid-column: 1 / -1;
    }

    @keyframes item-in {
      from {
        opacity: 0;
        translate: 40px 0;
      }
    }

    @media (max-width: 640px) {
      .card {
        grid-template-columns: minmax(0, 1fr);
      }

      .year {
        grid-column: 1;
        grid-row: auto;
        margin: 0 0 0.3rem;
        font-size: 3rem;
      }
    }

    .list {
      max-width: none;
    }

    .tasks {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 26rem), 1fr));
      gap: 0.35rem 2.4rem;
      margin-top: 1rem;
      line-height: 1.45;

      li {
        position: relative;
        padding-left: 1.2rem;
      }

      li::before {
        content: '';
        position: absolute;
        left: 0.15rem;
        top: 0.5em;
        width: 0.5rem;
        height: 0.5rem;
        background: var(--blue);
        transform: rotate(45deg);
      }
    }

    .stack {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      margin-top: 1rem;
    }
  `,
})
export class Experience {
  protected readonly jobs = JOBS;
}
