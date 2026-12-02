import { Injectable } from '@angular/core';
import { CONFIG } from './gifts';

export type Estado = 'bloqueada' | 'disponible' | 'abierta';
const KEY = 'melany-adviento';

@Injectable({ providedIn: 'root' })
export class CalendarService {
  private s: { abiertos: number[]; ultima: string } = this.cargar();

  private cargar() {
    try { const d = JSON.parse(localStorage.getItem(KEY) || ''); return { abiertos: Array.isArray(d.abiertos) ? d.abiertos : [], ultima: d.ultima || '' }; }
    catch { return { abiertos: [], ultima: '' }; }
  }
  private guardar() { try { localStorage.setItem(KEY, JSON.stringify(this.s)); } catch {} }

  hoy(): Date {
    if (!CONFIG.fechaSimulada) return new Date();
    const [y, m, d] = CONFIG.fechaSimulada.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  total() { return this.s.abiertos.length; }
  yaAbrioHoy() { return this.s.ultima === this.hoy().toDateString(); }

  estado(n: number): Estado {
    if (this.s.abiertos.includes(n)) return 'abierta';
    if (CONFIG.modoPrueba) return 'disponible';
    if (this.hoy() < new Date(CONFIG.year, CONFIG.mes, n)) return 'bloqueada';
    if (CONFIG.soloUnoPorDia && this.yaAbrioHoy()) return 'bloqueada';
    return 'disponible';
  }
  abrir(n: number) {
    if (!this.s.abiertos.includes(n)) this.s.abiertos.push(n);
    this.s.ultima = this.hoy().toDateString();
    this.guardar();
  }
  proxima(): Date {
    const h = this.hoy();
    return new Date(h.getFullYear(), h.getMonth(), h.getDate() + 1);
  }
}
