import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home-component',
  imports: [RouterLink],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {
  rutas =  [
    {
      nombre: 'Valorant API',
      ruta: '/valorant-API',
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRn2EZd4corLGSkCj53idrJnB8xnOD8KlAFOQ&s',
      descripcion: 'Esta es la Api de Valorant'
    },
    {
      nombre: 'Final Space API',
      ruta: '/final-space-API',
      imagen: 'https://images.steamusercontent.com/ugc/961969116458939514/336F01A9F162F5D00F55BC4DC5F73D016619C3E5/?imw=637&imh=358&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true',
      descripcion: 'Esta es la Api de Final Space'
    },
    {
      nombre: 'Pokemon TCG API',
      ruta: '/pokemonTCG-API',
      imagen: 'https://i.pinimg.com/736x/c7/05/7a/c7057ad87b96e4dc903bdfebb0e029e1.jpg',
      descripcion: 'Esta es la Api de Valorant'
    },
    {
      nombre: 'Monster Hunter API',
      ruta: '/monsterHunter-API',
      imagen: 'https://i.redd.it/wallpaper-compilation-from-wilds-release-s-capcom-survey-v0-j2rf3nqvmvle1.jpg?width=1920&format=pjpg&auto=webp&s=e7eb0e4b8570f180b7f107fff448a3c5cf12632f',
      descripcion: 'Esta es la Api de Valorant'
    }
    
    
  ]

}
