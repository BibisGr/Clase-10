import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Agente, ValorantInterface } from '../common/valorant-interface';
import { AgenteValorantInterface } from '../common/AgenteValorant';

@Injectable({
  providedIn: 'root',
})
export class ValorantService {
  private readonly url = 'https://valorant-api.com/v1/agents/'
  constructor(
    private http: HttpClient
  ) { }

  getAllAgentes(): Observable<ValorantInterface> {
    return this.http.get<ValorantInterface>(this.url);
  }
  
  getAgente(uuid: string): Observable<AgenteValorantInterface> {
    return this.http.get<AgenteValorantInterface>(this.url + uuid)
  }

}
