import { Component, inject, signal } from '@angular/core';
import { People } from '../../models/people.model';
import {
  form,
  FormRoot,
  FormField,
  required,
  minLength,
  min,
  max,
  email,
} from '@angular/forms/signals';
import { FormError } from '../form-error/form-error';
import { PeopleService } from '../../services/people-service.service';
import { Router } from '@angular/router';

@Component({
  imports: [FormRoot, FormError, FormField],
  selector: 'app-people-form',
  styleUrl: './people-form.css',
  templateUrl: './people-form.html',
})
export class PeopleForm {
  private readonly peopleService = inject(PeopleService);
  private readonly router = inject(Router);

  model = signal<People>({
    gender: 'other',
    email: '',
    name: {
      first: '',
      last: '',
    },
    location: {
      city: '',
      country: '',
    },
    picture: {
      large: 'https://randomuser.me/api/portraits/lego/1.jpg',
      medium: 'https://randomuser.me/api/portraits/lego/1.jpg',
      thumbnail: 'https://randomuser.me/api/portraits/lego/1.jpg',
    },
    login: {
      uuid: crypto.randomUUID(),
    },
    dob: {
      age: 0,
    },
    phone: '',
    cell: '',
  });

  peopleForm = form(
    this.model,
    (path) => {
      required(path.name.first, { message: 'Le prénom est obligatoire' });
      minLength(path.name.first, 2, { message: 'Le prénom doit contenir au moins 2 caractères' });
      required(path.name.last, { message: 'Le nom est obligatoire' });
      minLength(path.name.last, 2, { message: 'Le nom doit contenir au moins 2 caractères' });
      min(path.dob.age, 1, { message: "L'âge doit au être au minimun de 1" });
      max(path.dob.age, 120, { message: "L'âge doit au être au maximum de 120" });
      required(path.email, { message: "L'email est obligatoire" });
      email(path.email, { message: "L'email n'est pas dans le bon format" });
      required(path.location.city, { message: 'La ville est obligatoire' });
      required(path.location.country, { message: 'Le pays est obligatoire' });
    },
    { submission: { action: async () => this.add() } },
  );

  add(): void {
    this.peopleService.add(this.model());
    this.router.navigateByUrl('');
  }
}
