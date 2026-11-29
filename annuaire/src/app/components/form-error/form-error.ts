import { Component, input, signal } from '@angular/core';
import { FieldState } from '@angular/forms/signals';

@Component({
  imports: [],
  selector: 'app-form-error',
  styleUrl: './form-error.css',
  templateUrl: './form-error.html',
})
export class FormError {
  field = input.required<FieldState<number | string, string>>();
}
