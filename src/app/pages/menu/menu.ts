import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, viewChildren } from '@angular/core';
import { PROFILE, SECTIONS } from '../../data/portfolio';
import { TransitionService } from '../../core/transition.service';
import { SoundService } from '../../core/sound.service';
import { SoundToggle } from '../../shared/sound-toggle';

interface MenuItem {
  id: string;
  label: string;
  description: string;
  path?: string;
  href?: string;
  download?: string;
}

@Component({
  selector: 'app-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SoundToggle],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
  host: {
    '(document:keydown)': 'onKey($event)',
  },
})
export class Menu {
  private readonly transition = inject(TransitionService);
  private readonly sound = inject(SoundService);
  private readonly links = viewChildren<ElementRef<HTMLAnchorElement>>('link');

  protected readonly profile = PROFILE;

  /**
   * Escalonado irregular de cada fila, como en el menú del juego:
   * x = desplazamiento horizontal (em), a = opacidad del texto.
   */
  protected readonly look = [
    { x: 0.3, a: 0.86 },
    { x: 0.12, a: 0.92 },
    { x: -0.3, a: 0.8 },
    { x: 0.55, a: 0.7 },
    { x: 0, a: 0.9 },
    { x: -0.25, a: 0.84 },
    { x: 0.22, a: 0.95 },
  ];

  protected readonly items: MenuItem[] = [
    ...SECTIONS.map(({ id, label, description, path }) => ({ id, label, description, path })),
    {
      id: 'cv',
      label: 'Currículum',
      description: 'Descarga mi CV en PDF y llévatelo a donde quieras.',
      href: PROFILE.cv,
      download: PROFILE.cvFileName,
    },
  ];

  protected readonly selected = this.transition.menuIndex;
  protected readonly current = computed(() => this.items[this.selected()] ?? this.items[0]);


  protected select(index: number): void {
    if (index === this.selected()) return;
    this.selected.set(index);
    this.sound.play('move');
  }

  protected activate(event: MouseEvent, index: number): void {
    const item = this.items[index];
    this.select(index);
    this.sound.play('confirm');
    if (!item.path) return; // descarga del CV: comportamiento normal del enlace
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    this.transition.go(item.path);
  }

  private focusItem(index: number): void {
    const n = this.items.length;
    const i = ((index % n) + n) % n;
    this.select(i);
    this.links()[i]?.nativeElement.focus({ preventScroll: true });
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const links = this.links().map((l) => l.nativeElement);

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
      case 's':
      case 'S':
        event.preventDefault();
        this.focusItem(this.selected() + 1);
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
      case 'w':
      case 'W':
        event.preventDefault();
        this.focusItem(this.selected() - 1);
        break;
      case 'Enter':
        // Si el foco ya está en una opción, el navegador dispara su click.
        if (links.includes(document.activeElement as HTMLAnchorElement)) return;
        event.preventDefault();
        links[this.selected()]?.click();
        break;
      case ' ':
        event.preventDefault();
        links[this.selected()]?.click();
        break;
      default:
        if (/^[1-9]$/.test(event.key) && Number(event.key) <= this.items.length) {
          this.focusItem(Number(event.key) - 1);
        }
    }
  }
}
