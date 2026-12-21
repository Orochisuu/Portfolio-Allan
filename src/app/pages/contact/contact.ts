import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { CONTACTS, ContactLink, PROFILE } from '../../data/portfolio';
import { SoundService } from '../../core/sound.service';
import { Icon } from '../../shared/icon';
import { SectionShell } from '../../shared/section-shell';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionShell, Icon],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly contacts = CONTACTS;
  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();
  protected readonly copied = signal<string | null>(null);

  private readonly sound = inject(SoundService);
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected async copy(link: ContactLink): Promise<void> {
    if (!link.copy) return;
    try {
      await navigator.clipboard.writeText(link.copy);
      this.copied.set(link.id);
      this.sound.play('confirm');
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.copied.set(null), 1800);
    } catch {
      // Sin permiso de portapapeles: el enlace sigue funcionando.
    }
  }
}
