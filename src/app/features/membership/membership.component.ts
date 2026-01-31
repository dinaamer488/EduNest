// import { OwlOptions } from './../../../../node_modules/ngx-owl-carousel-o/lib/models/owl-options.model.d';
import { Component, signal } from '@angular/core';
import { MatList, MatListItem } from "@angular/material/list";
import {MatListModule} from '@angular/material/list';
import { MatIcon } from "@angular/material/icon";
import {MatExpansionModule} from '@angular/material/expansion';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-membership',
  imports: [MatList, MatListItem, MatListModule, MatIcon, MatExpansionModule,CarouselModule],
  templateUrl: './membership.component.html',
  styleUrl: './membership.component.css',
})
export class MembershipComponent {
  readonly panelOpenState = signal(false);
   customOptions: OwlOptions = {
    loop: true,
    // margin: ,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 3
      },
      1024:{
        items:4
      }
    },
    nav: true
  }

}
