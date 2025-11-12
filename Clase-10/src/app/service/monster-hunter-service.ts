import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MonsterHunterInterface } from '../common/monsterHunterInterface';
import { MonsterHunterWeaponsInterface } from '../common/MonterHunterWeaponsInterface';

@Injectable({
  providedIn: 'root',
})
export class MonsterHunterService {
  private readonly urlMonster = 'https://api.mh-api.com/v1/monsters/';
  private readonly urlWeapons = 'https://mhw-db.com/weapons/';

  constructor(private http: HttpClient) { }

  // metodos para obtener los monsters
  getMonsters(): Observable<MonsterHunterInterface> {
    return this.http.get<MonsterHunterInterface>(this.urlMonster)
  }
  getMonster(id: number): Observable<MonsterHunterInterface> {
    return this.http.get<MonsterHunterInterface>(this.urlMonster + id)
  }
  // metodos para obtener las armas
  getMWeapons(): Observable<MonsterHunterWeaponsInterface[]> {
    return this.http.get<MonsterHunterWeaponsInterface[]>(this.urlWeapons)
  }
  getWeapon(id: number): Observable<MonsterHunterWeaponsInterface> {
    return this.http.get<MonsterHunterWeaponsInterface>(this.urlWeapons + id)
  }

}
