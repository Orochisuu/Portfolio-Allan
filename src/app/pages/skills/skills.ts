import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SKILLS } from '../../data/portfolio';
import { Icon } from '../../shared/icon';
import { SectionShell } from '../../shared/section-shell';

@Component({
  selector: 'app-skills',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionShell, Icon],
  template: `
    <app-section-shell sectionId="habilidades">
      <div class="skills">
        @for (group of groups; track group.id; let g = $index) {
          <section class="panel" [style.--g]="g" [attr.aria-labelledby]="'sk-' + group.id">
            <header class="panel-head">
              <span class="panel-num" aria-hidden="true">{{ g + 1 }}</span>
              <h2 class="panel-title" [id]="'sk-' + group.id">{{ group.label }}</h2>
              <span class="panel-count">{{ group.items.length }}</span>
            </header>
            <ul class="panel-list">
              @for (skill of group.items; track skill.name; let i = $index) {
                <li class="skill" [style.--i]="i">
                  <span class="skill-icon"><app-icon [name]="skill.icon" /></span>
                  <span class="skill-name">{{ skill.name }}</span>
                </li>
              }
            </ul>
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
      gap: clamp(1.4rem, 3vw, 2.6rem) clamp(1.4rem, 3.5vw, 3.2rem);
    }

    .panel {
      position: relative;
      padding: 0 0 1rem;
      animation: panel-in 0.55s var(--ease-snap) calc(0.25s + var(--g) * 110ms) both;
    }

    .panel:nth-child(even) {
      margin-top: 2.2rem;
    }

    .panel-head {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      margin-bottom: 0.7rem;
      padding: 0.35rem 1.3rem 0.3rem 0.4rem;
      background: var(--red);
      clip-path: polygon(0 0, 100% 10%, 97% 100%, 1% 90%);
      transform: rotate(-2deg);
    }

    .panel-num {
      display: grid;
      place-items: center;
      width: 2.4rem;
      height: 2.4rem;
      font-family: var(--font-display);
      font-size: 1.5rem;
      color: var(--red);
      background: var(--black);
      clip-path: polygon(12% 0, 100% 8%, 88% 100%, 0 90%);
    }

    .panel-title {
      flex: 1;
      font-family: var(--font-display);
      font-size: clamp(1.5rem, 2.6vw, 2.1rem);
      font-weight: 400;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--white);
    }

    .panel-count {
      font-family: var(--font-heavy);
      font-size: 0.9rem;
      color: var(--black);
    }

    .panel-count::before {
      content: '×';
      margin-right: 0.15em;
    }

    .panel-list {
      display: grid;
      gap: 0.35rem;
    }

    .skill {
      position: relative;
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.4rem 1rem 0.35rem 0.5rem;
      background: var(--ink);
      clip-path: polygon(0 0, 100% 4%, 99% 100%, 1% 96%);
      transform: translateX(calc(var(--i) * 0.35rem));
      transition:
        background-color 0.15s,
        transform 0.2s var(--ease-snap);
      animation: skill-in 0.4s var(--ease-out) calc(0.45s + var(--g) * 110ms + var(--i) * 50ms) both;
    }

    .skill:hover {
      background: var(--white);
      transform: translateX(calc(var(--i) * 0.35rem + 0.9rem)) scale(1.03);
    }

    .skill-icon {
      display: grid;
      place-items: center;
      flex: none;
      width: 2.5rem;
      height: 2.5rem;
      font-size: 1.45rem;
      color: var(--black);
      background: var(--white);
      clip-path: polygon(10% 0, 100% 6%, 90% 100%, 0 94%);
      transition:
        background-color 0.15s,
        color 0.15s,
        transform 0.3s var(--ease-snap);
    }

    .skill:hover .skill-icon {
      color: var(--white);
      background: var(--red);
      transform: rotate(-8deg) scale(1.1);
    }

    .skill-name {
      font-family: var(--font-display);
      font-size: clamp(1.2rem, 2vw, 1.5rem);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--white);
      transition: color 0.15s;
    }

    .skill:hover .skill-name {
      color: var(--black);
    }

    @keyframes panel-in {
      from {
        opacity: 0;
        transform: translateY(40px) rotate(3deg);
      }
    }

    @keyframes skill-in {
      from {
        opacity: 0;
        transform: translateX(-40px);
      }
    }

    @media (max-width: 760px) {
      .skills {
        grid-template-columns: minmax(0, 1fr);
      }

      .panel:nth-child(even) {
        margin-top: 0;
      }
    }
  `,
})
export class Skills {
  protected readonly groups = SKILLS;
}
