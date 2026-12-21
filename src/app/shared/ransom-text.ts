import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

interface Glyph {
  char: string;
  index: number;
  variant: number;
  rotate: number;
  scale: number;
  lift: number;
}

/**
 * Texto "recortado": cada letra en su propio trozo de papel,
 * con fuente, color y giro distintos. El reparto es determinista
 * (no cambia entre recargas) para que el título sea siempre el mismo.
 */
@Component({
  selector: 'app-ransom',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': '"ransom ransom--" + tone()',
    '[class.ransom--animate]': 'animate()',
  },
  template: `
    <span class="sr-only">{{ text() }}</span>
    <span class="ransom__row" aria-hidden="true">
      @for (word of words(); track $index) {
        <span class="ransom__word">
          @for (g of word; track g.index) {
            <span
              [class]="'ransom__ch v' + g.variant"
              [style.--r]="g.rotate + 'deg'"
              [style.--s]="g.scale"
              [style.--y]="g.lift + 'em'"
              [style.--d]="delay() + g.index * 45 + 'ms'"
              >{{ g.char }}</span
            >
          }
        </span>
      }
    </span>
  `,
  styles: `
    :host {
      display: inline-block;
      max-width: 100%;
      line-height: 1;
    }

    /* Las palabras pueden pasar a la línea siguiente; las letras de una palabra, no. */
    .ransom__row {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.1em 0.32em;
    }

    .ransom__word {
      display: inline-flex;
      align-items: center;
      gap: 0.03em;
      white-space: nowrap;
    }

    .ransom__ch {
      display: inline-block;
      min-width: 0.62em;
      padding: 0.06em 0.09em 0.02em;
      text-align: center;
      font-family: var(--font-display);
      text-transform: uppercase;
      transform: translateY(var(--y)) rotate(var(--r)) scale(var(--s));
    }

    /* Las letras sin papel no necesitan ancho mínimo */
    .ransom__ch.v2 {
      min-width: 0;
    }

    :host(.ransom--animate) .ransom__ch {
      animation: ransom-drop 0.55s var(--ease-snap) var(--d) both;
    }

    @keyframes ransom-drop {
      0% {
        opacity: 0;
        transform: translateY(-0.6em) rotate(calc(var(--r) * -3)) scale(1.8);
      }
      100% {
        opacity: 1;
        transform: translateY(var(--y)) rotate(var(--r)) scale(var(--s));
      }
    }

    /* --- Sobre fondo rojo --- */
    :host(.ransom--light) {
      .v0 { background: var(--white); color: var(--black); }
      .v1 { background: var(--black); color: var(--white); font-family: var(--font-heavy); }
      .v2 { color: var(--white); padding-inline: 0.02em; -webkit-text-stroke: 0.05em var(--black); paint-order: stroke fill; }
      .v3 { background: var(--white); color: var(--red); font-family: var(--font-heavy); }
      .v4 { background: var(--black); color: var(--red); }
    }

    /* --- Sobre fondo negro --- */
    :host(.ransom--dark) {
      .v0 { background: var(--white); color: var(--black); }
      .v1 { background: var(--red); color: var(--white); font-family: var(--font-heavy); }
      .v2 { color: var(--white); padding-inline: 0.02em; }
      .v3 { background: var(--white); color: var(--red); font-family: var(--font-heavy); }
      .v4 { background: var(--black); color: var(--white); box-shadow: 0 0 0 0.05em var(--white); }
    }

    /* --- Sobre papel blanco --- */
    :host(.ransom--paper) {
      .v0 { background: var(--black); color: var(--white); }
      .v1 { background: var(--red); color: var(--white); font-family: var(--font-heavy); }
      .v2 { color: var(--black); padding-inline: 0.02em; }
      .v3 { background: var(--black); color: var(--red); font-family: var(--font-heavy); }
      .v4 { color: var(--red); padding-inline: 0.02em; }
    }
  `,
})
export class RansomText {
  readonly text = input.required<string>();
  readonly tone = input<'light' | 'dark' | 'paper'>('dark');
  readonly animate = input(true);
  readonly delay = input(0);
  /** Cambia la "tirada" de estilos sin cambiar el texto. */
  readonly seed = input(7);

  protected readonly words = computed<Glyph[][]>(() => {
    const seed = this.seed();
    const words: Glyph[][] = [[]];
    [...this.text()].forEach((char, i) => {
      if (char === ' ') {
        words.push([]);
        return;
      }
      const h = Math.abs((char.toUpperCase().charCodeAt(0) * 131 + (i + 1) * 977 + seed * 61) % 1009);
      const first = i === 0;
      words[words.length - 1].push({
        char,
        index: i,
        variant: first ? (seed % 2 === 0 ? 3 : 1) : h % 5,
        rotate: first ? -7 : ((h % 9) - 4) * 1.6,
        scale: first ? 1.22 : 0.9 + (h % 4) * 0.05,
        lift: ((h % 5) - 2) * 0.03,
      });
    });
    return words.filter((w) => w.length > 0);
  });
}
