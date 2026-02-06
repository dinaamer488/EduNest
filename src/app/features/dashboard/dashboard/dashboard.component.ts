import { Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { StatcardComponent } from '../../../shared/components/statcard/statcard.component';
import { MatIcon } from '@angular/material/icon';
import { RevenueChartComponent } from '../../../shared/components/charts/revenue-chart/revenue-chart.component';
import { DistributionChartComponent } from '../../../shared/components/charts/distribution-chart/distribution-chart.component';
import { CategoryChartComponent } from '../../../shared/components/charts/category-chart/category-chart.component';

@Component({
  selector: 'app-dashboard',
  imports: [
    MatButton,
    StatcardComponent,
    MatIcon,
    RevenueChartComponent,
    DistributionChartComponent,
    CategoryChartComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {}
