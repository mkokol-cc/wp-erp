import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  message: string;
  type: 'success' | 'error';
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private toastSignal = signal<ToastMessage | null>(null);
  toast = this.toastSignal.asReadonly();

  show(message: string, type: 'success' | 'error' = 'success') {
    this.toastSignal.set({ message, type });
    setTimeout(() => this.toastSignal.set(null), 4000);
  }
}