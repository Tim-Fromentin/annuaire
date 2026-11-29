import { Component, computed, inject } from '@angular/core';
import { FavoriteService } from '../../services/favorite-service.service';
import { PeopleService } from '../../services/people-service.service';
import { PeopleCard } from '../people-card/people-card';

@Component({
  imports: [PeopleCard],
  selector: 'app-favorites',
  styleUrl: './favorites.css',
  templateUrl: './favorites.html',
})
export class Favorites {
  favoriteService = inject(FavoriteService);
  peopleService = inject(PeopleService);

  favorites = computed(() => {
    return this.peopleService
      .peoples()
      .filter((people) => this.favoriteService.isFavorite(people.login.uuid));
  });
}
