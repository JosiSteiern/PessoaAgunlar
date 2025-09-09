import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Pessoa } from '../models/pessoa';

@Injectable({
  providedIn: 'root'
})
export class PessoaServiceService {

  http = inject(HttpClient);
  private apiKey = 'http://localhost:8080/api/pessoas';

  findAll(): Observable<Pessoa[]>{
    return this.http.get<Pessoa[]>(this.apiKey);
  }

  save(pessoa: Pessoa): Observable<Pessoa> {
  // Cria um novo objeto, convertendo Date para ISO string
  const body = {
    ...pessoa,
    dataNascimento: pessoa.dataNascimento 
      ? pessoa.dataNascimento.toISOString() // ISO 8601 completo
      : null
  };
  return this.http.post<Pessoa>(`${this.apiKey}/save`, body);
}

 findById(id: number): Observable<Pessoa> {
    return this.http.get<Pessoa>(`${this.apiKey}/${id}`);
  }


  constructor() { }
}
