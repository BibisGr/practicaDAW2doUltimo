import { Component, Input, OnInit } from '@angular/core';
import { FinalSpaceChar } from '../../common/finalSpaceInerface';
import { SMService } from '../../servicios/smservice';
import { Router } from "@angular/router";

@Component({
  selector: 'app-one-character',
  imports: [],
  templateUrl: './one-character.html',
  styleUrl: './one-character.css',
})
export class OneCharacter implements OnInit {

  currentpage!: number
  @Input('id') id!: number;
  oneChar?: FinalSpaceChar;
  todoslosPersonajes?:number;

  constructor(
    private service: SMService,
    private router: Router
  ) { 
    service.getAllChar().subscribe(
      {
        next:(data)=>{
          this.todoslosPersonajes = data.length
          console.log('cantidad de personajes' + this.todoslosPersonajes)
        }
      }
    )
  }

  ngOnInit(): void {
    this.currentpage = this.id
    //pasar el id del personaje a la current page
    this.loadOneChar()
    //funcion que carga el componente
  }

  loadOneChar() {
    const charId = String(this.currentpage);
    //cambio el this.id por this.currentpage
    this.service.getOneChar(charId).subscribe(
      {
        next: (data) => {
          this.oneChar = data
        },
        error: (err) => {
          console.log('no se cargaron los datos', err)
        },
        complete: () => {
          //esta linea le dice a la ruta que se convierta en la current page
          this.router.navigate([`personaje/${charId}`]);
          console.log('carga de datos correcta')
        }
      }
    )
  }
  first() {
    this.currentpage = 1
    this.loadOneChar()
  }
  prev() {
    --this.currentpage
    this.loadOneChar()
  }
  next() {
    ++this.currentpage
    this.loadOneChar()
  }
  last() {
    this.currentpage = this.todoslosPersonajes!
    this.loadOneChar()
  }


}
