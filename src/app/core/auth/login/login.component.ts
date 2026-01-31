import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormBuilder, FormsModule, ReactiveFormsModule} from '@angular/forms';
import { InputComponent } from "../../../shared/components/input/input.component";

@Component({
  selector: 'app-login',
  imports: [RouterLink, MatInputModule, MatFormFieldModule, FormsModule, InputComponent, ReactiveFormsModule, RouterLinkActive],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit{

private readonly fb=inject(FormBuilder)

  ngOnInit(): void {
      
  }
}
