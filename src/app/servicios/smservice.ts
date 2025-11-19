import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
// import { personajes, SMAllCharInterface } from '../common/SailorMoonAllChar';
import { HttpClient } from '@angular/common/http';
import { FinalSpaceChar } from '../common/finalSpaceInerface';

@Injectable({
  providedIn: 'root',
})
export class SMService {
  private readonly url = 'https://finalspaceapi.com/api/v0/character/'
  private http: HttpClient = inject(HttpClient)

  // constructor(private http: HttpClient){}

  getAllChar(): Observable<FinalSpaceChar[]> {
    return this.http.get<FinalSpaceChar[]>(this.url)
  }
  getOneChar(id: string): Observable<FinalSpaceChar> {
    return this.http.get<FinalSpaceChar>(this.url + id)
  }



}
