import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { InputComponent } from "../../../shared/components/input/input.component";
import { ReactiveFormsModule } from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormBuilder, FormsModule} from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [RouterLink, InputComponent, ReactiveFormsModule, RouterLinkActive,FormsModule,MatFormFieldModule,MatInputModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {

}
