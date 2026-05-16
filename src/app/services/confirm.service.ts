import { Injectable, signal } from '@angular/core';


export interface ConfirmData {
  title: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ConfirmService {

  private resolver: ((value: boolean) => void) | null = null;

  private confirmSignal = signal<ConfirmData | null>(null);

  confirmState = this.confirmSignal.asReadonly();

  confirm(data: ConfirmData): Promise<boolean> {

    this.confirmSignal.set(data);

    return new Promise<boolean>((resolve) => {
      this.resolver = resolve;
    });

  }

  accept() {

    this.resolver?.(true);

    this.close();

  }

  cancel() {

    this.resolver?.(false);

    this.close();

  }

  private close() {

    this.confirmSignal.set(null);

    this.resolver = null;

  }

}
