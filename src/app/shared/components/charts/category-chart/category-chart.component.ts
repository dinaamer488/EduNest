import { Component } from '@angular/core';
import {
  HighchartsChartDirective,
  HighchartsChartComponent,
  ChartConstructorType,
} from 'highcharts-angular';
@Component({
  selector: 'app-category-chart',
  imports: [HighchartsChartDirective, HighchartsChartComponent],
  templateUrl: './category-chart.component.html',
  styleUrl: './category-chart.component.css',
})
export class CategoryChartComponent {
  chartConstructor: ChartConstructorType = 'chart';
  chartOptions: Highcharts.Options = {
    chart: {
      type: 'column',
      backgroundColor: 'transparent',
      spacing: [20, 20, 20, 20],
    },

    title: {
      text: '',
    },
    xAxis: {
      categories: [
        'Graphic',
        '3D Design',
        'Illustration',
        'UI/UX Design',
        'Business',
        'Motion',
        'Mini Class',
        'Short Course',
      ],
      lineColor: 'transparent',
      tickLength: 0,
    },

    yAxis: {
      title: { text: '' },
      gridLineDashStyle: 'Dash',
      plotLines: [
        {
          value: 260,
          dashStyle: 'Dash',
          color: '#999',
          width: 1,
          label: {
            text: 'Avg',
            align: 'left',
            style: { color: '#000' },
          },
        },
      ],
    },

    legend: {
      enabled: false,
    },

    tooltip: {
      shared: true,
      useHTML: true,
      backgroundColor: 'white',
      borderRadius: 10,
      shadow: true,
      formatter: function () {
        const points = this.points!;
        const students = points[0].y;
        const courses = points[1].y;
        return `
    <div style="
      min-width:180px;
      padding:12px 14px;
      border-radius:12px;
      background:#fff;
      box-shadow:0 8px 24px rgba(0,0,0,.12);
      font-family:Inter, sans-serif;
      cursor: pointer;
    ">
      
      <div style="
        font-size:14px;
        font-weight:600;
        margin-bottom:10px;
        color:#111;
      ">
        ${this.x}
      </div>

      <div style="
        display:flex;
        align-items:center;
        justify-content:space-between;
        margin-bottom:6px;
        font-size:13px;
      ">
        <div style="display:flex;align-items:center;gap:6px;color:#555">
          <span style="
            width:8px;
            height:8px;
            border-radius:50%;
            background:#14b8a6;
            display:inline-block;
          "></span>
          Students
        </div>
        <b style="color:#111">${students}</b>
      </div>

      <div style="
        display:flex;
        align-items:center;
        justify-content:space-between;
        font-size:13px;
      ">
        <div style="display:flex;align-items:center;gap:6px;color:#555">
          <span style="
            width:8px;
            height:8px;
            border-radius:50%;
            background:#fbbf24;
            display:inline-block;
          "></span>
          Courses
        </div>
        <b style="color:#111">${courses}</b>
      </div>

    </div>
  `;
      },
    },

    plotOptions: {
      column: {
        borderRadius: 6,
        pointPadding: 0.15,
        groupPadding: 0.2,
      },
    },
    series: [
      {
        type: 'column',
        name: 'Students Enrolled',
        color: '#14b8a6',
        data: [250, 340, 450, 380, 410, 290, 250, 370],
      },
      {
        type: 'column',
        name: 'Number of Courses',
        color: '#fbbf24',
        data: [180, 230, 320, 190, 280, 120, 190, 330],
      },
    ],
    credits: { enabled: false },
  };
}
