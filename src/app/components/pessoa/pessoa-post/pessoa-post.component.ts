import { Component, inject } from '@angular/core';
import { PrincipalComponent } from "../../layout/principal/principal.component";
import { MdbFormsModule } from 'mdb-angular-ui-kit/forms';
import { Pessoa } from '../../../models/pessoa';
import { FormsModule } from '@angular/forms';
import { PessoaServiceService } from '../../../services/pessoa-service.service';

@Component({
  selector: 'app-pessoa-post',
  imports: [PrincipalComponent, MdbFormsModule, FormsModule],
  templateUrl: './pessoa-post.component.html',
  styleUrls: ['./pessoa-post.component.scss']
})
export class PessoaPostComponent {

  pessoa: Pessoa = {
    id: undefined,
    nome: '',
    cpf: '',
    email: '',
    dataNascimento: undefined
  };

  pessoaService = inject(PessoaServiceService);

  // Getter e Setter para o input type="date"
  get dataNascimentoStr(): string {
    return this.pessoa.dataNascimento
      ? this.pessoa.dataNascimento.toISOString().split('T')[0]
      : '';
  }

  set dataNascimentoStr(value: string) {
    this.pessoa.dataNascimento = value ? new Date(value) : undefined;
  }

  save() {
    console.log(this.pessoa);
    this.pessoaService.save(this.pessoa).subscribe({
      next: (pessoa: Pessoa) => {
        console.log(pessoa);
        alert("Novo usuário cadastrado com sucesso!");
      },
      error: (error: any) => {
        console.error(error);
        alert("Algo deu errado, tente novamente");
      }
    });
  }
}
