import { computed, Service, signal } from '@angular/core';

@Service()
export class FavoriteService {
  favorites = signal<string[]>(JSON.parse(localStorage.getItem('favorites') ?? '[]'));

  count = computed(() => {
    return this.favorites().length;
  });

  add(uuid: string): void {
    this.favorites.update((favorite) => {
      return favorite.includes(uuid)
        ? favorite.filter((otherFavorite) => otherFavorite !== uuid)
        : [...favorite, uuid];
    });
    localStorage.setItem('favorites', JSON.stringify(this.favorites()));
  }

  isFavorite(uuid: string): boolean {
    return this.favorites().includes(uuid);
  }
}
