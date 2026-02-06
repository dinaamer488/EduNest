import { RouterOutlet } from '@angular/router';
import { Component, computed, signal } from '@angular/core';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { MatToolbar } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
@Component({
  selector: 'app-dashboard-layout',
  imports: [RouterOutlet, SidebarComponent, MatButtonModule, MatSidenavModule, MatIcon, MatToolbar],
  templateUrl: './dashboard-layout.component.html',
  styleUrl: './dashboard-layout.component.css',
})
export class DashboardLayoutComponent {
  sideNavOpened = signal(true);
  toggleSideNav() {
    this.sideNavOpened.set(!this.sideNavOpened());
  }
}
