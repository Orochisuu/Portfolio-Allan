import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { PROFILE } from '../../data/portfolio';
import { TransitionService } from '../../core/transition.service';
import { RansomText } from '../../shared/ransom-text';
import { SectionShell } from '../../shared/section-shell';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionShell, RansomText],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  private readonly transition = inject(TransitionService);

  protected readonly profile = PROFILE;
  protected readonly fullText = PROFILE.bio.join(' ');
  protected readonly typed = signal('');
  protected readonly done = signal(false);

  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));

    afterNextRender(() => {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        this.skip();
        return;
      }
      let i = 0;
      // Pequeña pausa para que entre la animación de la sección.
      setTimeout(() => {
        this.timer = setInterval(() => {
          i += 2;
          this.typed.set(this.fullText.slice(0, i));
          if (i >= this.fullText.length) this.skip();
        }, 22);
      }, 650);
    });
  }

  protected skip(): void {
    clearInterval(this.timer);
    this.typed.set(this.fullText);
    this.done.set(true);
  }

  protected contact(event: MouseEvent): void {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    this.transition.go('/contacto');
  }
}
