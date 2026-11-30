import { Component } from '@angular/core';

@Component({
  selector: 'app-estoque',
  standalone: true,
  imports: [],
  template: `
    <div class="estoque-page">
      <h2>Estoque</h2>
      <p>Módulo de estoque em desenvolvimento.</p>
    </div>
  `,
  styles: [`
    .estoque-page { padding: 24px; }
    h2 { font-size: 24px; font-weight: 600; margin-bottom: 16px; }
  `]
})
export class EstoqueComponent {}