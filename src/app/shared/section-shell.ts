import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { SECTIONS } from '../data/portfolio';
import { TransitionService } from '../core/transition.service';
import { SoundService } from '../core/sound.service';
import { SoundToggle } from './sound-toggle';

/**
 * Marco común de cada sección, como las pantallas internas de Persona 3 Reload:
 * rótulo gigante en gris sobre una franja blanca, píldora "Info",
 * selector Q / E arriba a la derecha y la guía abajo a la derecha.
 */
@Component({
  selector: 'app-section-shell',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SoundToggle],
  host: {
    '(document:keydown)': 'onKey($event)',
    '[class.is-left]': "align() === 'left'",
  },
  template: `
    <div class="shell">
      <header class="head">
        <span class="band" aria-hidden="true"></span>
        <h1 class="title">{{ current().label }}</h1>

        <div class="top-right">
          <nav class="switch" aria-label="Secciones">
            <span class="switch-name" aria-hidden="true">{{ current().label }}</span>
            <div class="switch-row">
              <a class="sw sw--prev" [href]="prev().path" (click)="nav($event, prev().path)" [attr.aria-label]="'Anterior: ' + prev().label">
                <i class="chev" aria-hidden="true"></i><b>Q</b>
              </a>
              <ol class="dots">
                @for (s of sections; track s.id) {
                  <li [class.on]="s.id === sectionId()">
                    <a [href]="s.path" (click)="nav($event, s.path)" [attr.aria-current]="s.id === sectionId() ? 'page' : null">
                      <span class="sr-only">{{ s.label }}</span>
                    </a>
                  </li>
                }
              </ol>
              <a class="sw sw--next" [href]="next().path" (click)="nav($event, next().path)" [attr.aria-label]="'Siguiente: ' + next().label">
                <b>E</b><i class="chev" aria-hidden="true"></i>
              </a>
            </div>
          </nav>

          <app-sound-toggle compact />
          <a class="pill" href="/" (click)="nav($event, '/')">Menú <kbd>Esc</kbd></a>
        </div>

        <div class="wrap">
          <p class="p3-info info">{{ current().description }}</p>
        </div>
      </header>

      <div class="wrap body">
        <ng-content />
      </div>

      <footer class="guide">
        <p class="guide-text">{{ current().guide }}</p>
        <p class="guide-rule" aria-hidden="true"><span>Guía</span></p>
        <p class="guide-keys">
          <a href="/" (click)="nav($event, '/')"><kbd>Esc</kbd>Volver</a>
          <span><kbd>Q</kbd><kbd>E</kbd>Sección</span>
          <ng-content select="[hint]" />
        </p>
      </footer>
    </div>
  `,
  styleUrl: './section-shell.scss',
})
export class SectionShell {
  private readonly transition = inject(TransitionService);
  private readonly sound = inject(SoundService);

  readonly sectionId = input.required<string>();
  /** 'left': contenido pegado a la izquierda (Habilidades, Educación); por defecto, centrado. */
  readonly align = input<'center' | 'left'>('center');

  protected readonly sections = SECTIONS;

  private readonly index = computed(() =>
    Math.max(
      0,
      SECTIONS.findIndex((s) => s.id === this.sectionId()),
    ),
  );

  protected readonly current = computed(() => SECTIONS[this.index()]);
  protected readonly prev = computed(() => SECTIONS[(this.index() - 1 + SECTIONS.length) % SECTIONS.length]);
  protected readonly next = computed(() => SECTIONS[(this.index() + 1) % SECTIONS.length]);

  protected nav(event: MouseEvent, path: string): void {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    this.go(path);
  }

  /** Volver al menú suena distinto que cambiar de sección. */
  private go(path: string): void {
    if (path === this.current().path) return;
    this.sound.play(path === '/' ? 'back' : 'switch');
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
        this.go('/');
        break;
      case 'q':
      case 'Q':
        this.go(this.prev().path);
        break;
      case 'e':
      case 'E':
        this.go(this.next().path);
        break;
    }
  }
}
