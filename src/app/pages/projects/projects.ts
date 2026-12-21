import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { PROFILE, PROJECTS } from '../../data/portfolio';
import { Icon } from '../../shared/icon';
import { RansomText } from '../../shared/ransom-text';
import { SectionShell } from '../../shared/section-shell';

type Media = 'video' | 'site';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionShell, RansomText, Icon],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  host: {
    '(document:keydown)': 'onKey($event)',
  },
})
export class Projects {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly projects = PROJECTS;
  protected readonly github = PROFILE.github;

  protected readonly selected = signal(0);
  protected readonly image = signal(0);
  protected readonly media = signal<Media | null>(null);

  protected readonly current = computed(() => this.projects[this.selected()]);

  /** URL propia y fija del proyecto: seguro marcarla como recurso de confianza. */
  protected readonly liveUrl = computed(() => {
    const live = this.current().live;
    return live ? this.sanitizer.bypassSecurityTrustResourceUrl(live) : null;
  });

  protected choose(index: number): void {
    if (index === this.selected()) return;
    this.selected.set(index);
    this.image.set(0);
  }

  protected open(kind: Media): void {
    this.media.set(kind);
    this.dialog().nativeElement.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  /** Al cerrarse se destruye el vídeo / iframe, así deja de sonar. */
  protected onClosed(): void {
    this.media.set(null);
  }

  protected onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }

  protected onKey(event: KeyboardEvent): void {
    if (this.media() || event.ctrlKey || event.metaKey || event.altKey) return;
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
      this.image.set((this.image() + step + images) % images);
    }
  }
}
