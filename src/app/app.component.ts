import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-main',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './app.component.html'
})
export class AppComponent {
    titre: string = 'Mon Application Angular 20';
    description: string = 'Ma première application Angular !';
    annee: number = 2026;
    version: string = 'Angular v20';

    prenom: string = 'Yahya';
    noteMax: number = 20;
    estEtudiant: boolean = true;
}