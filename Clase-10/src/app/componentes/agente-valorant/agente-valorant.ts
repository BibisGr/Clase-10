import { Component, inject, Input, OnInit } from '@angular/core';
import { ValorantService } from '../../service/valorant-service';
import { ActivatedRoute, Router } from '@angular/router';
import { AgenteValorantInterface } from '../../common/AgenteValorant';

@Component({
  selector: 'app-agente-valorant',
  imports: [],
  templateUrl: './agente-valorant.html',
  styleUrl: './agente-valorant.css',
})
export class AgenteValorant implements OnInit {
  @Input('uuid') uuid!: string;

  agente?: AgenteValorantInterface   // aqu'i hubo que cambiar porque aunque carga se queda indefinido
  private readonly apiService: ValorantService = inject(ValorantService)

  constructor(
  ) { }
  ngOnInit(): void {
    this.loadCharacter();
  }

  loadCharacter() {
    // const uuid = this.activatedRouted.snapshot.params['uuid'];
    this.apiService.getAgente(this.uuid).subscribe(
      {
        next: (data) => {
          this.agente = data;
        },
        error: (err) => {
          console.log('error al cagar los datos del productos por:' + err);
        },
        complete: () => {
          console.log('carga de producto exitosa');
        }
      }
    )
  }

}
