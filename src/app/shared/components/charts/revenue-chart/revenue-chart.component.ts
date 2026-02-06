import { Component } from '@angular/core';
import {
  HighchartsChartDirective,
  HighchartsChartComponent,
  ChartConstructorType,
} from 'highcharts-angular';
@Component({
  selector: 'app-revenue-chart',
  imports: [HighchartsChartDirective, HighchartsChartComponent],
  templateUrl: './revenue-chart.component.html',
  styleUrl: './revenue-chart.component.css',
})
export class RevenueChartComponent {
  chartConstructor: ChartConstructorType = 'chart';
  chartOptions: Highcharts.Options = {
    chart: {
      type: 'area',
      height: undefined,
    },
    title: {
      text: '',
    },
    xAxis: {
      categories: [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
      ],
    },
    yAxis: {
      title: {
        text: 'value',
      },
    },
    series: [
      {
        name: 'Total Revenue',
        data: [10, 2, 32, 4, 58, 6, 74, 8, 98, 10, 11, 12],
        type: 'area',
        color: '#0099A7',
        fillOpacity: 0.3,
      },
    ],
    responsive: {
      rules: [
        {
          condition: {
            maxWidth: 640,
          },
          chartOptions: {
            xAxis: {
              labels: {
                step: 2,
                rotation: -45,
              },
            },
          },
        },
      ],
    },
    credits: {
      enabled: false,
    },
    plotOptions: {
      area: {
        marker: {
          enabled: false,
        },
      },
    },
  };
}
