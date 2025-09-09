import { Component, inject, Inject } from '@angular/core';
import { PrincipalComponent } from "../../layout/principal/principal.component";
import { RouterLink } from '@angular/router';
import { PessoaServiceService } from '../../../services/pessoa-service.service';
import { Pessoa } from '../../../models/pessoa';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pessoa-list',
  imports: [PrincipalComponent, RouterLink, CommonModule],
  templateUrl: './pessoa-list.component.html',
  styleUrl: './pessoa-list.component.scss'
})
export class PessoaListComponent {

  pessoas: Pessoa[] = [];
  pessoaService = inject(PessoaServiceService);

  ngOnInit() : void{
    this.findAll();
  }

  findAll(){
    this.pessoaService.findAll().subscribe({
      next : (pessoas: Pessoa[]) => {
        this.pessoas = pessoas;
      },
      error: (erro: any) => {
        console.error(erro);
      }
    })
  }

  edit(pessoa: Pessoa){
    console.log(pessoa + "deu");
  }

}
