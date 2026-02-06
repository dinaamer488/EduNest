import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { CardComponent } from '../../../shared/components/card/card.component';

@Component({
  selector: 'app-blog',
  // standalone: true,
  imports: [MatCardModule, MatButtonModule, MatIcon, CardComponent],
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css'],
})
export class BlogComponent {}
