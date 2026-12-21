import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { PROFILE, PROJECTS } from '../../data/portfolio';
import { SoundService } from '../../core/sound.service';
import { Icon } from '../../shared/icon';
import { SectionShell } from '../../shared/section-shell';

type View = 'images' | 'video' | 'site';

/** Ancho al que se pinta la web en vivo antes de escalarla al visor (vista de escritorio). */
const SITE_WIDTH = 1280;
/** Pantalla de móvil para las apps pensadas para el teléfono. */
const PHONE = { w: 390, h: 780 };

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionShell, Icon],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  host: {
    '(document:keydown)': 'onKey($event)',
  },
})
export class Projects {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly sound = inject(SoundService);
  private readonly frame = viewChild.required<ElementRef<HTMLElement>>('frame');

  protected readonly projects = PROJECTS;
  protected readonly github = PROFILE.github;

  protected readonly selected = signal(0);
  protected readonly image = signal(0);
  protected readonly view = signal<View>('images');
  /** Tamaño del visor, para escalar la web en vivo. */
  private readonly box = signal({ w: 640, h: 400 });

  protected readonly phone = PHONE;
  protected readonly isPhone = computed(() => !!this.current().liveMobile);
  protected readonly siteWidth = computed(() => (this.isPhone() ? PHONE.w : SITE_WIDTH));
  /** Escala de la web en vivo para que quepa entera en el visor. */
  protected readonly scale = computed(() => {
    const { w, h } = this.box();
    return this.isPhone() ? Math.min(1, (h - 24) / PHONE.h) : w / SITE_WIDTH;
  });

  protected readonly current = computed(() => this.projects[this.selected()]);

  /** URL propia y fija del proyecto: seguro marcarla como recurso de confianza. */
  protected readonly liveUrl = computed(() => {
    const live = this.current().live;
    return live ? this.sanitizer.bypassSecurityTrustResourceUrl(live) : null;
  });

  constructor() {
    let observer: ResizeObserver | undefined;
    afterNextRender(() => {
      observer = new ResizeObserver(([entry]) =>
        this.box.set({ w: entry.contentRect.width, h: entry.contentRect.height }),
      );
      observer.observe(this.frame().nativeElement);
    });
    inject(DestroyRef).onDestroy(() => observer?.disconnect());
  }

  protected choose(index: number): void {
    if (index === this.selected()) return;
    this.selected.set(index);
    this.image.set(0);
    this.view.set('images');
    this.sound.play('move');
  }

  protected showImage(index: number): void {
    if (index === this.image() && this.view() === 'images') return;
    this.image.set(index);
    this.view.set('images');
    this.sound.play('move');
  }

  protected show(view: View): void {
    if (view === this.view()) return;
    this.view.set(view);
    this.sound.play('switch');
  }

  protected onKey(event: KeyboardEvent): void {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    // Las flechas sobre el vídeo sirven para avanzar / retroceder.
    if ((event.target as HTMLElement | null)?.closest('video')) return;

    const n = this.projects.length;
    if (event.key === 'ArrowDown' || event.key === 's' || event.key === 'S') {
      event.preventDefault();
      this.choose((this.selected() + 1) % n);
    } else if (event.key === 'ArrowUp' || event.key === 'w' || event.key === 'W') {
      event.preventDefault();
      this.choose((this.selected() - 1 + n) % n);
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      const images = this.current().images.length;
      if (images < 2) return;
      event.preventDefault();
      const step = event.key === 'ArrowRight' ? 1 : -1;
      this.showImage((this.image() + step + images) % images);
    }
  }
}
