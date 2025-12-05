import { Component, OnInit } from '@angular/core';
import { ValorantInterface } from '../../common/valorant-interface';
import { ValorantService } from '../../service/valorant-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-valorant-component',
  imports: [RouterLink],
  templateUrl: './valorant-component.html',
  styleUrl: './valorant-component.css',
})
export class ValorantComponent implements OnInit{
  allAgentes?:ValorantInterface//si es un objeto
  // agente:Agente[] = [] //asi si es un array
  
  constructor(private service: ValorantService){}

  ngOnInit(): void {
    this.loadAllAgentes();
  }

  loadAllAgentes() {
    this.service.getAllAgentes().subscribe(
      {
        next:(data)=>{
          this.allAgentes = data
        },
        error:(err)=>{
          console.log('no se cargaron los datos por :', err)
        },
        complete:()=>{
          console.log('carga correcta los datos')
        }
      }
    )
  }

}
