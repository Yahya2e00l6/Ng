import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  standalone: true,
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.css']
})
export class ProfilComponent {
  nom: string = 'Doe';
  prenom: string = 'Yahya';
  email: string = 'yahya@example.com';
  niveau: string = 'Débutant Angular';
}
