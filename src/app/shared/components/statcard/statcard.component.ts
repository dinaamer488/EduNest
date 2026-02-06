import { Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-statcard',
  imports: [MatIcon, RouterLink],
  templateUrl: './statcard.component.html',
  styleUrl: './statcard.component.css',
})
export class StatcardComponent {
  title = input<string>('');
  subtitle = input<string>('');
  nav = input<string>('');
}
