import { Component, inject, OnInit } from '@angular/core';
import { FinalSpaceInterface } from '../../common/FinalSpaceInterface';
import { FinalSpaceService } from '../../service/final-space-service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-final-space-component',
  imports: [],
  templateUrl: './final-space-component.html',
  styleUrl: './final-space-component.css',
})
export class FinalSpaceComponent implements OnInit {
  
  characterAll: FinalSpaceInterface[] = [] //asi si es un array
  
  private apiservice: FinalSpaceService = inject(FinalSpaceService)
  
  constructor() { }
  
  ngOnInit(): void {
   this.loadAllCharacters();
  }
  loadAllCharacters() {
    this.apiservice.getAllChar().subscribe(
      {
        next:(data)=>{
          this.characterAll = data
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


