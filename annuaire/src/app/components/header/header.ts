import { Component, inject } from '@angular/core';
import { PeopleService } from '../../services/people-service.service';
import { FavoriteService } from '../../services/favorite-service.service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  private readonly peopleService = inject(PeopleService);
  peopleCount = this.peopleService.count;

  private readonly favoriteService = inject(FavoriteService);
  favoriteCount = this.favoriteService.count;
}
