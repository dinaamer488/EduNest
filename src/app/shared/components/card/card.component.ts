import { Component, Input } from '@angular/core';
import { MatCard, MatCardContent } from "@angular/material/card";
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-card',
  imports: [MatCard, MatCardContent, MatCardModule, MatButtonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  @Input() imageSrc: string = '';

}
