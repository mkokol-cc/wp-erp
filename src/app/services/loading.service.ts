import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {

  // contador interno de requests activas
  private requests = signal(0);

  // signal derivado
  loading = computed(() => this.requests() > 0);

  show() {
    this.requests.update(v => v + 1);
  }

  hide() {
    this.requests.update(v => Math.max(0, v - 1));
  }
}
