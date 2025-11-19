import { Component, inject, OnInit } from '@angular/core';
import { SMAllCharInterface } from '../../common/SailorMoonAllChar';
import { SMService } from '../../servicios/smservice';
import { FinalSpaceChar } from '../../common/finalSpaceInerface';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-all-characters',
  imports: [RouterLink],
  templateUrl: './all-characters.html',
  styleUrl: './all-characters.css',
})
export class AllCharacters implements OnInit {

  // constructor(private smService: SMService){}

  private serviceFS: SMService = inject(SMService)

  allChar: FinalSpaceChar[] = []

  ngOnInit(): void {
    this.loadAllChar()
  }
  loadAllChar() {
    this.serviceFS.getAllChar().subscribe(
      {
        next:(data)=>{
          this.allChar = data
        },
        error:(err)=>{
          console.log('no se cargaron los datos', err)
        },
        complete:()=>{
          console.log('carga de datos correcta')
        }
      }
    )
  }


}
