import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILLS } from '../../data/portfolio';
import { Icon } from '../../shared/icon';
import { SectionShell } from '../../shared/section-shell';

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionShell, Icon],
  template: `
    <app-section-shell sectionId="habilidades" align="left">
      <div class="skills">
        @for (group of groups; track group.id; let g = $index) {
          <section class="group" [style.--g]="g" [attr.aria-labelledby]="'sk-' + group.id">
            <h2 class="label" [id]="'sk-' + group.id">
              {{ group.label }}
              <span class="count">{{ group.items.length + (group.extra?.length ?? 0) }}</span>
            </h2>
            <ul class="rows">
              @for (skill of group.items; track skill.name) {
                <li class="row">
                  <span class="row-icon"><app-icon [name]="skill.icon" /></span>
                  <span class="row-name">{{ skill.name }}</span>
                </li>
              }
            </ul>
            @if (group.extra?.length) {
              <ul class="extra" [attr.aria-label]="'Más de ' + group.label">
                @for (e of group.extra; track e) {
                  <li class="p3-chip">{{ e }}</li>
                }
              </ul>
            }
          </section>
        }
      </div>
    </app-section-shell>
  `,
  styles: `
    :host {
      display: block;
    }

    .skills {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: clamp(1.8rem, 3.5vw, 2.8rem) clamp(1.6rem, 4vw, 3.6rem);
    }

    .group {
      min-width: 0;
      animation: group-in 0.4s var(--ease-out) calc(0.12s + var(--g) * 70ms) both;
    }

    /* Rótulo pequeño subrayado */
    .label {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      margin-bottom: 0.6rem;
      font-family: var(--font-menu);
      font-weight: 700;
      font-style: italic;
      font-size: 1.1rem;
      text-transform: uppercase;
      color: var(--white);

      &::after {
        content: '';
        order: 1;
        flex: 1;
        height: 1px;
        background: currentColor;
      }
    }

    .count {
      order: 2;
      font-size: 0.85rem;
      color: var(--cyan);

      &::before {
        content: '×';
        margin-right: 0.1em;
      }
    }

    .rows {
      display: grid;
      gap: 0.3rem;
    }

    .row {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      padding: 0.2rem 0.8rem 0.2rem 0.2rem;
      border-radius: 3px;
      transition:
        background-color 0.1s,
        color 0.1s,
        box-shadow 0.1s;

      &:hover {
        color: var(--black);
        background: var(--white);
        box-shadow: inset 0 0 0 3px var(--blue);

        .row-icon {
          color: var(--navy-row);
          background: var(--cyan);
        }
      }
    }

    .row-icon {
      display: grid;
      place-items: center;
      flex: none;
      width: 2.4rem;
      height: 2rem;
      font-size: 1.3rem;
      color: var(--cyan);
      background: var(--navy-row);
      border-radius: 3px;
    }

    .row-name {
      font-weight: 600;
      font-size: 1.12rem;
    }

    .extra {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
      margin-top: 0.7rem;
    }

    @keyframes group-in {
      from {
        opacity: 0;
        translate: 0 16px;
      }
    }

    @media (max-width: 760px) {
      .skills {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class Skills {
  protected readonly groups = SKILLS;
}
