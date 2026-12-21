import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  viewChildren,
} from '@angular/core';
import { PROFILE, SECTIONS } from '../../data/portfolio';
import { TransitionService } from '../../core/transition.service';
import { RansomText } from '../../shared/ransom-text';

interface MenuItem {
  id: string;
  label: string;
  description: string;
  path?: string;
  href?: string;
  download?: string;
}

const WEEKDAYS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

function partOfDay(hour: number): string {
  if (hour < 6) return 'Madrugada';
  if (hour < 13) return 'Mañana';
  if (hour < 20) return 'Tarde';
  return 'Noche';
}

@Component({
  selector: 'app-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RansomText],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
  host: {
    '(document:keydown)': 'onKey($event)',
    '(pointermove)': 'onPointer($event)',
  },
})
export class Menu {
  private readonly transition = inject(TransitionService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly links = viewChildren<ElementRef<HTMLAnchorElement>>('link');
  private frame = 0;

  protected readonly profile = PROFILE;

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

  protected readonly today = (() => {
    const d = new Date();
    return {
      day: String(d.getDate()).padStart(2, '0'),
      month: String(d.getMonth() + 1).padStart(2, '0'),
      weekday: WEEKDAYS[d.getDay()],
      part: partOfDay(d.getHours()),
    };
  })();

  protected select(index: number): void {
    this.selected.set(index);
  }

  protected activate(event: MouseEvent, index: number): void {
    const item = this.items[index];
    this.select(index);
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

  /** Paralaje suave del retrato y los rayos al mover el ratón. */
  protected onPointer(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      const el = this.host.nativeElement;
      el.style.setProperty('--mx', (event.clientX / innerWidth - 0.5).toFixed(3));
      el.style.setProperty('--my', (event.clientY / innerHeight - 0.5).toFixed(3));
    });
  }
}
