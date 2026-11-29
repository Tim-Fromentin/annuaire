import { Component, computed, inject, input, output } from '@angular/core';
import { People } from '../../models/people.model';
import { RouterLink } from '@angular/router';
import { FavoriteService } from '../../services/favorite-service.service';

@Component({
  imports: [RouterLink],
  selector: 'app-people-card',
  styleUrl: './people-card.css',
  templateUrl: './people-card.html',
})
export class PeopleCard {
  readonly people = input.required<People>();

  favorite = input<boolean>(false);
  addFavorite = output<People>();
}
