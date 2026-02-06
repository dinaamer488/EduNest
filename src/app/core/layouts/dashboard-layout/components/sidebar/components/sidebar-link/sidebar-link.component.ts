import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-sidebar-link',
  imports: [RouterLink, RouterLinkActive, MatIcon],
  templateUrl: './sidebar-link.component.html',
  styleUrl: './sidebar-link.component.css',
})
export class SidebarLinkComponent {
  route = input<string>('');
  icon = input<string>('');
  label = input<string>('');
}
