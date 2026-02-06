import { Component } from '@angular/core';
import {
  HighchartsChartDirective,
  HighchartsChartComponent,
  ChartConstructorType,
} from 'highcharts-angular';
@Component({
  selector: 'app-distribution-chart',
  imports: [HighchartsChartDirective, HighchartsChartComponent],
  templateUrl: './distribution-chart.component.html',
  styleUrl: './distribution-chart.component.css',
})
export class DistributionChartComponent {
  chartConstructor: ChartConstructorType = 'chart';
  chartOptions: Highcharts.Options = {
    chart: {
      type: 'pie',
      plotBackgroundColor: undefined,
      plotBorderWidth: undefined,
      plotShadow: false,
    },
    title: {
      text: '',
    },
    tooltip: {
      pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
    },
    accessibility: {
      point: {
        valueSuffix: '%',
      },
    },

    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: 'pointer',
        dataLabels: {
          enabled: true,
          format: '<b>{point.name}</b>: {point.percentage:.1f} %',
        },
      },
    },
    series: [
      {
        name: 'Users',
        type: 'pie',
        data: [
          {
            name: 'Students',
            y: 70.67,
            sliced: true,
            selected: true,
            color: '#0099A7',
          },
          {
            name: 'Admin',
            y: 10,
            color: '#01464D',
          },
          {
            name: 'Mentor',
            y: 14.77,
            color: '#007881',
          },
        ],
      },
    ],
    credits: {
      enabled: false,
    },
  };
}
