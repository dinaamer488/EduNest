import { Component, input, Input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormField, MatLabel } from "@angular/material/input";

@Component({
  selector: 'app-input',
  imports: [MatFormField, MatLabel,ReactiveFormsModule],
  templateUrl: './input.component.html',
  styleUrl: './input.component.css',
})
export class InputComponent {

  @Input() control:any;
  @Input() inputLabel!:string;
  @Input() inputType!:string;
  @Input() inputId!:string;

 

}
