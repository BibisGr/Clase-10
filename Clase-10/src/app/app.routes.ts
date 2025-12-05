import { Routes } from '@angular/router';
import { HomeComponent } from './componentes/home-component/home-component';
import { ValorantComponent } from './componentes/valorant-component/valorant-component';
import { FinalSpaceComponent } from './componentes/final-space-component/final-space-component';
import { PokemonTCGComponent } from './componentes/pokemon-tcgcomponent/pokemon-tcgcomponent';
import { PageNotFound } from './componentes/page-not-found/page-not-found';
import { MonsterHunterComponent } from './componentes/monster-hunter-component/monster-hunter-component';
import { AgenteValorant } from './componentes/agente-valorant/agente-valorant';

export const routes: Routes = [
  {path: '', redirectTo: '/home', pathMatch:'full'},
  {path: 'home', component: HomeComponent},
  {path: 'valorant-API', component: ValorantComponent},
  {path: 'agente/detalles/:uuid', component: AgenteValorant},
  {path: 'final-space-API', component: FinalSpaceComponent},
  {path: 'pokemonTCG-API', component: PokemonTCGComponent},
  {path: 'monsterHunter-API', component: MonsterHunterComponent},
  {path: '*', component: PageNotFound}
];
