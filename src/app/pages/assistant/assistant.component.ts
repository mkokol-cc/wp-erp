import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

@Component({
  selector: 'app-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './assistant.component.html',
  styleUrl: './assistant.component.css'
})
export class AssistantComponent {
  userInput = signal('');
  isTyping = signal(false);

  messages = signal<ChatMessage[]>([
    {
      role: 'assistant',
      content: '¡Hola! Soy tu asistente inteligente de ERP CORE. ¿En qué puedo ayudarte hoy? Puedo analizar tus ventas, revisar el inventario o ayudarte con la logística.',
      timestamp: new Date()
    }
  ]);

  suggestions = signal([
    '¿Cuáles fueron las ventas de hoy?',
    '¿Qué productos tienen poco stock?',
    'Resumen de pedidos pendientes',
    'Analiza el rendimiento del mes'
  ]);

  sendMessage(text?: string) {
    const content = text || this.userInput().trim();
    if (!content) return;

    // Agregar mensaje del usuario
    this.messages.update(prev => [...prev, {
      role: 'user',
      content,
      timestamp: new Date()
    }]);

    this.userInput.set('');
    this.simulateResponse(content);
  }

  private simulateResponse(query: string) {
    this.isTyping.set(true);
    
    setTimeout(() => {
      this.messages.update(prev => [...prev, {
        role: 'assistant',
        content: `He analizado tu consulta sobre "${query}". Según los datos de WooCommerce, el sistema está operando con normalidade y he detectado una tendencia positiva en la categoría Tecnología.`,
        timestamp: new Date()
      }]);
      this.isTyping.set(false);
    }, 1500);
  }
}
