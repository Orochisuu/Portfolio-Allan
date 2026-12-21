import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  viewChild,
} from '@angular/core';

/**
 * Luz bajo el agua: los "ceros" de un campo de ondas deformado forman una red
 * de líneas brillantes que se mueve sin parar, como los reflejos del menú de P3R.
 */
const WATER_SHADER = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;

float waves(vec2 p, float t) {
  p.x += 0.55 * sin(p.y * 0.8 + t * 0.7);
  p.y += 0.45 * sin(p.x * 1.1 - t * 0.6);
  p.x += 0.25 * sin(p.y * 2.1 + t * 1.1);
  return sin(p.x + t * 0.35) * sin(p.y * 1.2 - t * 0.45);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res.y;
  float t = u_time * 0.55;
  vec2 p = vec2(uv.x * 4.6, uv.y * 8.0);
  float a = waves(p, t);
  float b = waves(p * 1.8 + vec2(2.3, 5.1), t * 1.3 + 4.0);
  float light = pow(1.0 - abs(a), 9.0) * 0.85 + pow(1.0 - abs(b), 12.0) * 0.5;
  float depth = gl_FragCoord.y / u_res.y;
  light *= mix(0.3, 1.0, smoothstep(0.0, 0.85, depth));
  light = clamp(light, 0.0, 1.0);
  gl_FragColor = vec4(vec3(light), light);
}`;

/** Pinta el agua en el canvas a media resolución. Devuelve la función para pararla. */
function startWater(canvas: HTMLCanvasElement): () => void {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
  if (!gl) return () => {};

  const compile = (type: number, src: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    return shader;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}'));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, WATER_SHADER));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);

  // Un triángulo que cubre toda la pantalla
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(program, 'u_res');
  const uTime = gl.getUniformLocation(program, 'u_time');

  const scale = 0.5;
  const draw = (seconds: number) => {
    const w = Math.max(1, Math.round(canvas.clientWidth * scale));
    const h = Math.max(1, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(uRes, w, h);
    gl.uniform1f(uTime, seconds);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  canvas.classList.add('is-ready');

  // Con movimiento reducido: un solo fotograma, que se repinta si cambia el tamaño.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const still = () => draw(12);
    still();
    addEventListener('resize', still);
    return () => removeEventListener('resize', still);
  }

  const start = performance.now();
  let frame = requestAnimationFrame(function loop(now) {
    draw((now - start) / 1000);
    frame = requestAnimationFrame(loop);
  });
  return () => cancelAnimationFrame(frame);
}

/**
 * Fondo fijo al estilo de Persona 3 Reload: degradado celeste → azul eléctrico
 * con reflejos de agua que se mueven despacio y alguna esquirla rosa.
 * En las secciones el azul es más profundo y un panel azul noche en diagonal
 * ocupa la izquierda, como en la pantalla de configuración del juego.
 */
@Component({
  selector: 'app-backdrop',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[class.is-menu]': 'mode() === "menu"',
    '[class.is-section]': 'mode() === "section"',
  },
  template: `
    <canvas #water class="caustics"></canvas>
    <div class="water"></div>
    <div class="water water--slow"></div>
    <div class="shine"></div>
    <div class="panel"></div>
    @for (s of shards; track $index) {
      <i
        class="shard"
        [class.shard--menu]="s.menu"
        [style.--x]="s.x + '%'"
        [style.--y]="s.y + '%'"
        [style.--k]="s.k"
        [style.--r]="s.r + 'deg'"
        [style.--dl]="s.d + 's'"
      ></i>
    }
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      z-index: 0;
      overflow: hidden;
      pointer-events: none;
      background: var(--menu-bg);
    }

    :host(.is-section) {
      background: var(--section-bg);
    }

    /* --- Luz bajo el agua (WebGL) --- */
    .caustics {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      filter: blur(0.6px);
      transition: opacity 1s;
    }

    .caustics.is-ready {
      opacity: 0.5;
    }

    :host(.is-section) .caustics.is-ready {
      opacity: 0.16;
    }

    /* --- Reflejos de agua (base estática) --- */
    .water {
      position: absolute;
      inset: -10%;
      background: url('/img/water.svg') center / cover no-repeat;
      opacity: 0.5;
      -webkit-mask-image: linear-gradient(to bottom, #000 0%, rgb(0 0 0 / 0.55) 45%, transparent 85%);
      mask-image: linear-gradient(to bottom, #000 0%, rgb(0 0 0 / 0.55) 45%, transparent 85%);
      animation: drift 38s ease-in-out infinite alternate;
    }

    .water--slow {
      opacity: 0.3;
      transform: scale(1.5) rotate(180deg);
      animation: drift-b 54s ease-in-out infinite alternate;
    }

    :host(.is-section) .water {
      opacity: 0.16;
    }

    :host(.is-section) .water--slow {
      opacity: 0.1;
    }

    /* Luz suave que entra desde arriba */
    .shine {
      position: absolute;
      inset: 0;
      background:
        radial-gradient(70% 45% at 70% 0%, rgb(255 255 255 / 0.35), transparent 70%),
        radial-gradient(60% 50% at 10% 100%, rgb(20 30 200 / 0.45), transparent 70%);
    }

    :host(.is-section) .shine {
      opacity: 0.4;
    }

    /* --- Panel azul noche en diagonal (solo secciones) --- */
    .panel {
      position: absolute;
      inset: 0;
      background: rgb(var(--navy-rgb) / 0.88);
      clip-path: polygon(0 0, 64% 0, 46% 100%, 0 100%);
      opacity: 0;
      transform: translateX(-12%);
      transition:
        opacity 0.4s,
        transform 0.6s var(--ease-out);
    }

    :host(.is-section) .panel {
      opacity: 1;
      transform: none;
    }

    /* --- Esquirlas rosas --- */
    .shard {
      position: absolute;
      left: var(--x);
      top: var(--y);
      width: calc(var(--k) * 2.2vmin);
      height: calc(var(--k) * 1.5vmin);
      background: linear-gradient(135deg, rgb(255 140 210 / 0.95), rgb(190 60 230 / 0.75));
      clip-path: polygon(0 30%, 100% 0, 70% 100%);
      rotate: var(--r);
      opacity: 0.85;
      animation: float 6s ease-in-out var(--dl) infinite alternate;
    }

    :host(.is-menu) .shard:not(.shard--menu),
    :host(.is-section) .shard--menu {
      display: none;
    }

    @keyframes drift {
      to {
        transform: translate(3%, 2%);
      }
    }

    @keyframes drift-b {
      to {
        transform: scale(1.5) rotate(180deg) translate(4%, -3%);
      }
    }

    @keyframes float {
      to {
        translate: 2vmin -3.5vmin;
        rotate: calc(var(--r) + 50deg);
      }
    }
  `,
})
export class Backdrop {
  readonly mode = input<'menu' | 'section'>('menu');

  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('water');

  constructor() {
    let stop = () => {};
    afterNextRender(() => (stop = startWater(this.canvas().nativeElement)));
    inject(DestroyRef).onDestroy(() => stop());
  }

  /** Posición, tamaño, giro y retardo de cada esquirla. */
  protected readonly shards = [
    { menu: true, x: 31, y: 22, k: 1.1, r: 20, d: -1 },
    { menu: true, x: 6, y: 52, k: 0.8, r: -30, d: -3 },
    { menu: true, x: 25, y: 47, k: 1.4, r: 60, d: -2 },
    { menu: true, x: 21, y: 72, k: 1, r: -10, d: -5 },
    { menu: true, x: 12, y: 86, k: 1.3, r: 40, d: -4 },
    { menu: true, x: 36, y: 9, k: 0.7, r: -50, d: -6 },
    { menu: false, x: 88, y: 70, k: 1.2, r: 30, d: -2 },
    { menu: false, x: 80, y: 84, k: 0.8, r: -40, d: -4 },
    { menu: false, x: 93, y: 40, k: 0.9, r: 10, d: -1 },
  ];
}
