import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { Backdrop } from './shared/backdrop';
import { Wipe } from './shared/wipe';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, Backdrop, Wipe],
  template: `
    <app-backdrop [mode]="mode()" />
    <div class="stage">
      <router-outlet />
    </div>
    <app-wipe />
  `,
  styles: `
    .stage {
      position: relative;
      z-index: 1;
      min-height: 100dvh;
      /* Las animaciones de entrada desde la derecha no deben ensanchar la página en móvil */
      overflow-x: clip;
    }
  `,
})
export class App {
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: location.pathname },
  );

  protected readonly mode = computed(() => (this.url().split(/[?#]/)[0] === '/' ? 'menu' : 'section'));
}
