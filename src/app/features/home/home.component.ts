import { Component } from '@angular/core';
import { Navbar } from "../../shared/components/navbar/navbar";
import {MatButtonModule} from '@angular/material/button';
import { MatIcon } from "@angular/material/icon";
import {MatListModule} from '@angular/material/list';

@Component({
  selector: 'app-home',
  imports: [Navbar, MatButtonModule, MatIcon, MatListModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {

}
