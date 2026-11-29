import { Routes } from '@angular/router';
import { PeoplesList } from './components/peoples-list/peoples-list';
import { PeopleDetails } from './components/people-details/people-details';
import { NotFound } from './components/not-found/not-found';
import { Favorites } from './components/favorites/favorites';
import { PeopleForm } from './components/people-form/people-form';

export const routes: Routes = [
  { path: '', component: PeoplesList },
  {
    path: 'favoris',
    component: Favorites,
  },
  {
    path: 'ajouter',
    component: PeopleForm,
  },
  {
    path: 'personnes/:uuid',
    component: PeopleDetails,
  },
  {
    path: '**',
    component: NotFound,
  },
];
