import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-salutation',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div style="border: 2px solid #dd0031; padding: 12px; border-radius: 6px; margin-top: 12px;">
      <h2>Bonjour depuis le composant Salutation</h2>
      <p>Je suis un composant Angular.</p>
    </div>
  `
})
export class SalutationComponent {}
