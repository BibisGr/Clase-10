import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FinalSpaceInterface } from '../common/FinalSpaceInterface';

@Injectable({
  providedIn: 'root',
})
export class FinalSpaceService {
  private readonly url = 'https://finalspaceapi.com/api/v0/character/'
  
  
  private http : HttpClient = inject(HttpClient);
  constructor(){}

  getAllChar():Observable<FinalSpaceInterface[]>{
      return this.http.get<FinalSpaceInterface[]>(this.url);
    }
  
    getChar(id: string ):Observable<FinalSpaceInterface>{
      return this.http.get<FinalSpaceInterface>(this.url + id);
    }
}
