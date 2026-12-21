import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Icono SVG de public/img pintado con máscara CSS (hereda el color del texto). */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'icon',
    '[style.--icon]': 'url()',
    '[attr.role]': 'label() ? "img" : null',
    '[attr.aria-label]': 'label() || null',
    '[attr.aria-hidden]': 'label() ? null : "true"',
  },
  template: '',
})
export class Icon {
  readonly name = input.required<string>();
  readonly label = input('');

  protected readonly url = computed(() => `url("/img/${this.name()}.svg")`);
}
