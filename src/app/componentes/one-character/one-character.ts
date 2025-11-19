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

  currentpage!:number
  @Input('id') id!: number;
  oneChar?: FinalSpaceChar;

  constructor(
    private service: SMService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadOneChar()
  }

  loadOneChar() {
    const charId = String(this.id);
    this.service.getOneChar(charId).subscribe(
      {
        next: (data) => {
          this.oneChar = data
        },
        error: (err) => {
          console.log('no se cargaron los datos', err)
        },
        complete: () => {
          this.router.navigate([`personaje/${charId}`]);
          console.log('carga de datos correcta')
        }
      }
    )
  }
  last() {
    throw new Error('Method not implemented.');
  }
  next() {
    throw new Error('Method not implemented.');
  }
  first() {
    throw new Error('Method not implemented.');
  }
  prev() {
    throw new Error('Method not implemented.');
  }
}
