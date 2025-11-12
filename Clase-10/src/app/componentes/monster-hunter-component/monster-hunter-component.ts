import { Component, OnInit } from '@angular/core';
import { MonsterHunterService } from '../../service/monster-hunter-service';
import { MonsterHunterWeaponsInterface } from '../../common/MonterHunterWeaponsInterface';
import { MonsterHunterInterface } from '../../common/monsterHunterInterface';

@Component({
  selector: 'app-monster-hunter-component',
  imports: [],
  templateUrl: './monster-hunter-component.html',
  styleUrl: './monster-hunter-component.css',
})
export class MonsterHunterComponent implements OnInit {
  allMonsters!: MonsterHunterInterface;
  allWeapons: MonsterHunterWeaponsInterface[] = []

  constructor(private serviceMonsterHunter: MonsterHunterService) { }

  ngOnInit(): void {
    this.loadAllMonters();
    this.loadAllWeapons();
  }
  loadAllWeapons() {
    this.serviceMonsterHunter.getMWeapons().subscribe(
      {
        next: (data) => {
          this.allWeapons = data;
        },
        error: (err) => {
          console.log('no se puedieron cargar los datos por:', err)
        },
        complete: () => {
          console.log('Carga de datos completa')
        },
      }
    )
  }

  loadAllMonters() {
    this.serviceMonsterHunter.getMonsters().subscribe(
      {
        next: (data) => {
          this.allMonsters = data;
        },
        error: (err) => {
          console.log('no se puedieron cargar los datos por:', err)
        },
        complete: () => {
          console.log('Carga de datos completa')
        },
      }
    )
  }

}
