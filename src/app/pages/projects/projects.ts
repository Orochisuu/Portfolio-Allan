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
  protected readonly siteWidth = SITE_WIDTH;

  protected readonly selected = signal(0);
  protected readonly image = signal(0);
  protected readonly view = signal<View>('images');
  /** Escala de la web en vivo para que quepa entera en el visor. */
  protected readonly scale = signal(0.5);

  protected readonly current = computed(() => this.projects[this.selected()]);

  /** URL propia y fija del proyecto: seguro marcarla como recurso de confianza. */
  protected readonly liveUrl = computed(() => {
    const live = this.current().live;
    return live ? this.sanitizer.bypassSecurityTrustResourceUrl(live) : null;
  });

  constructor() {
    let observer: ResizeObserver | undefined;
    afterNextRender(() => {
      observer = new ResizeObserver(([entry]) => this.scale.set(entry.contentRect.width / SITE_WIDTH));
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
