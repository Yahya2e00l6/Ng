import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AppComponent } from './app.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AppComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}
