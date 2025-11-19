import { Routes } from '@angular/router';
import { Home } from './componentes/home/home';
import { AllCharacters } from './componentes/all-characters/all-characters';
import { OneCharacter } from './componentes/one-character/one-character';

export const routes: Routes = [
    {path: '', redirectTo: '/home', pathMatch: 'full'},
    {path: 'home', component: Home},
    {path: 'personajes', component: AllCharacters},
    {path: 'personaje/:id', component: OneCharacter},
];
