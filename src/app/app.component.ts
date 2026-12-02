import { Component, OnDestroy } from '@angular/core';
import { CalendarService } from './calendar.service';
import { CONFIG, GIFTS, Gift, Tipo } from './gifts';

const ICONOS: Record<Tipo, string> = { vale: '🎟️', adivinanza: '🔮', foto: '📷', cancion: '🎵', reto: '💌', carta: '✉️', pista: '🎬' };
const AVISOS = ['Aún no, paciencia 😉', 'Tramposa, vuelve mañana 💗', 'Ese regalito todavía duerme 🌙', 'Mañana te toca, princesa ✨', 'No se vale espiar 🙈'];

// Paletas de los mini regalos (papel claro, papel fuerte, cinta): rosados y pasteles de princesa
const PALETAS: [string, string, string][] = [
  ['#ffc2d9', '#ff9fc3', '#ffffff'],
  ['#e8d4ff', '#c9a8f5', '#ffd1e3'],
  ['#ffd9c7', '#ffb59e', '#ffffff'],
  ['#cfe8ff', '#a6d0f7', '#ffd1e3'],
  ['#ffd6e8', '#ff8fbd', '#fff6c9'],
  ['#d4f2e4', '#a8e0c6', '#ffd1e3'],
  ['#fff0b8', '#ffd97a', '#ff9fc3'],
  ['#ffb8d1', '#f27aa6', '#ffffff']
];

type Fase = 'cerrada' | 'abriendo' | 'plana' | 'calendario';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnDestroy {
  gifts = GIFTS;
  total = GIFTS.length;
  fase: Fase = 'cerrada';
  sel: Gift | null = null;
  cerrando = false;
  verRespuesta = false;
  sacudir = 0;
  abriendoDia = 0;
  aviso = '';
  avisoId = 0;
  cuenta = '';
  sonando = false;
  volumen = 0.7;
  private audio?: HTMLAudioElement;
  private avisoTimer?: ReturnType<typeof setTimeout>;
  private timer = setInterval(() => this.actualizarCuenta(), 1000);

  // Decoración del fondo
  estrellas = Array.from({ length: 22 }, () => ({
    x: Math.random() * 100, y: Math.random() * 70, s: 5 + Math.random() * 8, d: 2 + Math.random() * 4, r: -Math.random() * 5
  }));
  nieve = Array.from({ length: 14 }, () => ({
    x: Math.random() * 100, s: 3 + Math.random() * 5, d: 8 + Math.random() * 10, r: -Math.random() * 18, o: 0.4 + Math.random() * 0.5
  }));
  luces = Array.from({ length: 5 }, () => ({
    x: Math.random() * 100, y: Math.random() * 100, s: 80 + Math.random() * 180, d: 14 + Math.random() * 14, r: -Math.random() * 20
  }));
  bombillos = this.calcularGuirnalda();

  // Partículas de la caja grande
  chispas = Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * Math.PI * 2 + Math.random() * 0.3;
    const dist = 140 + Math.random() * 220;
    return {
      dx: Math.cos(a) * dist, dy: Math.sin(a) * dist * 0.8 - 120,
      t: ['💗', '✨', '💖', '🌸', '⭐', '💕'][i % 6], d: Math.random() * 0.25, s: 16 + Math.random() * 16
    };
  });
  // Partículas de cada mini regalo
  chispitas = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return { dx: Math.cos(a) * 60, dy: Math.sin(a) * 50 - 30, t: i % 2 ? '✨' : '💗' };
  });
  corazones: { x: number; d: number; t: string; s: number; r: number }[] = [];

  constructor(public svc: CalendarService) { this.actualizarCuenta(); }
  ngOnDestroy() { clearInterval(this.timer); this.detener(); }

  icono(t: Tipo) { return ICONOS[t]; }
  paleta(n: number) { return PALETAS[(n * 3) % PALETAS.length]; }
  patron(n: number) { return 'p' + ((n * 5 + 2) % 8); }
  giro(n: number) { return (((n * 37) % 7) - 3) * 0.5; }
  get hayProxima() { return !CONFIG.modoPrueba && this.svc.hoy().getDate() < this.total; }
  get progreso() { return (this.svc.total() / this.total) * 100; }

  private calcularGuirnalda() {
    // Dos guirnaldas colgando (curvas cuadráticas) con bombillos sobre ellas
    const res: { x: number; y: number; c: string; d: number }[] = [];
    const colores = ['#ff9fc3', '#ffe08a', '#bfe3ff', '#d9b8ff', '#ff7eb6'];
    let k = 0;
    for (const [x0, x1] of [[0, 50], [50, 100]]) {
      for (let i = 1; i <= 7; i++) {
        const t = i / 8;
        const y = (1 - t) ** 2 * 6 + 2 * (1 - t) * t * 62 + t ** 2 * 6;
        res.push({ x: x0 + (x1 - x0) * t, y, c: colores[k % colores.length], d: (k % 4) * 0.4 });
        k++;
      }
    }
    return res;
  }

  actualizarCuenta() {
    const ms = Math.max(0, this.svc.proxima().getTime() - new Date().getTime());
    const p = (n: number) => String(Math.floor(n)).padStart(2, '0');
    this.cuenta = `${p(ms / 3600000)}:${p((ms / 60000) % 60)}:${p((ms / 1000) % 60)}`;
  }

  abrirCaja() {
    if (this.fase !== 'cerrada') return;
    this.fase = 'abriendo';
    setTimeout(() => (this.fase = 'plana'), 1700);      // la caja se acuesta y queda de frente
    setTimeout(() => (this.fase = 'calendario'), 2800); // aparece el titulo con el progreso
  }

  tocar(g: Gift) {
    if (this.abriendoDia || this.fase !== 'calendario') return;
    const e = this.svc.estado(g.dia);
    if (e === 'bloqueada') {
      this.sacudir = g.dia;
      setTimeout(() => (this.sacudir = 0), 550);
      this.mostrarAviso(this.svc.yaAbrioHoy() && CONFIG.soloUnoPorDia ? 'Hoy ya abriste uno, mañana hay otro 💗' : AVISOS[Math.floor(Math.random() * AVISOS.length)]);
      return;
    }
    if (e === 'disponible') {
      this.abriendoDia = g.dia;
      setTimeout(() => {
        this.svc.abrir(g.dia);
        this.abriendoDia = 0;
        this.lluviaDeCorazones();
        this.mostrarCarta(g);
      }, 1100);
      return;
    }
    this.mostrarCarta(g);
  }

  private mostrarCarta(g: Gift) {
    this.verRespuesta = false;
    this.cerrando = false;
    this.sel = g;
    this.reproducir(g.cancion);
  }

  mostrarAviso(t: string) {
    clearTimeout(this.avisoTimer);
    this.aviso = t;
    this.avisoId++;
    this.avisoTimer = setTimeout(() => (this.aviso = ''), 2400);
  }

  lluviaDeCorazones() {
    this.corazones = Array.from({ length: 18 }, () => ({
      x: Math.random() * 100, d: 2 + Math.random() * 2, s: 18 + Math.random() * 18, r: Math.random() * 0.8,
      t: ['💗', '💖', '✨', '🌸', '💕'][Math.floor(Math.random() * 5)]
    }));
    setTimeout(() => (this.corazones = []), 5000);
  }

  reproducir(src?: string) {
    this.detener();
    if (!src) return;
    this.audio = new Audio(src);
    this.audio.volume = this.volumen;
    this.audio.loop = true;
    this.audio.play().then(() => (this.sonando = true)).catch(() => (this.sonando = false));
  }
  pausa() {
    if (!this.audio) return;
    if (this.audio.paused) { this.audio.play(); this.sonando = true; } else { this.audio.pause(); this.sonando = false; }
  }
  vol(v: string) { this.volumen = +v; if (this.audio) this.audio.volume = this.volumen; }
  detener() { this.audio?.pause(); this.audio = undefined; this.sonando = false; }

  cerrar() {
    if (this.cerrando) return;
    this.detener();
    this.cerrando = true;
    setTimeout(() => { this.sel = null; this.cerrando = false; }, 380);
  }
}
