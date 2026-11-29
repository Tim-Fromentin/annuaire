import { Component, computed, inject, signal } from '@angular/core';
import { PeopleService } from '../../services/people-service.service';
import { PeopleCard } from '../people-card/people-card';
import { FavoriteService } from '../../services/favorite-service.service';

@Component({
  imports: [PeopleCard],
  selector: 'app-peoples-list',
  styleUrl: './peoples-list.css',
  templateUrl: './peoples-list.html',
})
export class PeoplesList {
  private readonly peopleService = inject(PeopleService);
  favoriteService = inject(FavoriteService);
  searchText = signal<string>('');
  peoples = computed(() => {
    return this.peopleService.searchByFirstAndLastName(this.searchText());
  });
  readonly isLoading = this.peopleService.isLoading;
  readonly errorMessage = this.peopleService.errorMessage;

  onChange(event: Event) {
    this.searchText.set((event.target as HTMLInputElement).value);
  }
  clearSearch() {
    this.searchText.set('');
  }
}
