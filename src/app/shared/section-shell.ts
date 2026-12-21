import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { SECTIONS } from '../data/portfolio';
import { TransitionService } from '../core/transition.service';
import { RansomText } from './ransom-text';

/**
 * Marco común de cada sección: botón de volver, título recortado,
 * pestañas Q / E para saltar entre secciones y barra de controles.
 */
@Component({
  selector: 'app-section-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RansomText],
  host: {
    '(document:keydown)': 'onKey($event)',
  },
  template: `
    <div class="shell">
      <header class="head">
        <a class="back" href="/" (click)="nav($event, '/')">
          <kbd>Esc</kbd>
          <span>Menú</span>
        </a>

        <nav class="tabs" aria-label="Secciones">
          <a class="tab tab--prev" [href]="prev().path" (click)="nav($event, prev().path)">
            <kbd>Q</kbd><span>{{ prev().label }}</span>
          </a>
          <ol class="pips">
            @for (s of sections; track s.id) {
              <li [class.on]="s.id === sectionId()">
                <a [href]="s.path" (click)="nav($event, s.path)" [attr.aria-current]="s.id === sectionId() ? 'page' : null">
                  <span class="sr-only">{{ s.label }}</span>
                </a>
              </li>
            }
          </ol>
          <a class="tab tab--next" [href]="next().path" (click)="nav($event, next().path)">
            <span>{{ next().label }}</span><kbd>E</kbd>
          </a>
        </nav>
      </header>

      <div class="title-block">
        <h1 class="title"><app-ransom [text]="current().label" tone="dark" [seed]="current().label.length" /></h1>
        <p class="subtitle"><span class="num">{{ number() }}</span>{{ current().description }}</p>
      </div>

      <div class="body">
        <ng-content />
      </div>

      <footer class="foot">
        <span><kbd>Esc</kbd> Volver</span>
        <span><kbd>Q</kbd><kbd>E</kbd> Cambiar sección</span>
        <ng-content select="[hint]" />
      </footer>
    </div>
  `,
  styleUrl: './section-shell.scss',
})
export class SectionShell {
  private readonly transition = inject(TransitionService);

  readonly sectionId = input.required<string>();

  protected readonly sections = SECTIONS;

  private readonly index = computed(() =>
    Math.max(
      0,
      SECTIONS.findIndex((s) => s.id === this.sectionId()),
    ),
  );

  protected readonly current = computed(() => SECTIONS[this.index()]);
  protected readonly number = computed(() => String(this.index() + 1).padStart(2, '0'));
  protected readonly prev = computed(() => SECTIONS[(this.index() - 1 + SECTIONS.length) % SECTIONS.length]);
  protected readonly next = computed(() => SECTIONS[(this.index() + 1) % SECTIONS.length]);

  protected nav(event: MouseEvent, path: string): void {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    this.transition.go(path);
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (document.querySelector('dialog[open]')) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;

    switch (event.key) {
      case 'Escape':
      case 'Backspace':
        event.preventDefault();
        this.transition.go('/');
        break;
      case 'q':
      case 'Q':
        this.transition.go(this.prev().path);
        break;
      case 'e':
      case 'E':
        this.transition.go(this.next().path);
        break;
    }
  }
}
