import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SoundService } from './sound.service';

export type WipePhase = 'idle' | 'cover' | 'reveal';

const COVER_MS = 430;
const REVEAL_MS = 560;

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Navegación con "barrido" diagonal: las franjas tapan la pantalla,
 * cambia la ruta y se retiran. Respeta prefers-reduced-motion.
 */
@Injectable({ providedIn: 'root' })
export class TransitionService {
  private readonly router = inject(Router);
  private readonly sound = inject(SoundService);

  readonly phase = signal<WipePhase>('idle');

  /** Índice seleccionado en el menú principal (se recuerda al volver). */
  readonly menuIndex = signal(0);

  private get reducedMotion(): boolean {
    return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  async go(url: string): Promise<void> {
    if (this.phase() !== 'idle' || this.router.url === url) return;

    if (this.reducedMotion) {
      await this.router.navigateByUrl(url);
      return;
    }

    this.phase.set('cover');
    this.sound.play('whoosh');
    await wait(COVER_MS);
    await this.router.navigateByUrl(url);
    this.phase.set('reveal');
    await wait(REVEAL_MS);
    this.phase.set('idle');
  }
}
