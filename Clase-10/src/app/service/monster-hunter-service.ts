import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Monster } from '../common/monsterHunterInterface';
import { Weapons } from '../common/MonterHunterWeaponsInterface';


@Injectable({
  providedIn: 'root',
})
export class MonsterHunterService {
  private readonly urlMonster = 'https://mhw-db.com/monsters/';
  private readonly urlWeapons = 'https://mhw-db.com/weapons/';

  constructor(private http: HttpClient) { }

  // metodos para obtener los monsters
  getMonsters(): Observable<Monster[]> {
    return this.http.get<Monster[]>(this.urlMonster)
  }
  getMonster(id: number): Observable<Monster> {
    return this.http.get<Monster>(this.urlMonster + id)
  }

  // metodos para obtener las armas
  getMWeapons(): Observable<Weapons[]> {
    return this.http.get<Weapons[]>(this.urlWeapons)
  }
  getWeapon(id: number): Observable<Weapons> {
    return this.http.get<Weapons>(this.urlWeapons + id)
  }

}
