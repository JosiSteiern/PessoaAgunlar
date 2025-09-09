import { Component, inject } from '@angular/core';
import { PrincipalComponent } from "../../layout/principal/principal.component";
import { Pessoa } from '../../../models/pessoa';
import { PessoaServiceService } from '../../../services/pessoa-service.service';

@Component({
  selector: 'app-pessoa-details',
  imports: [PrincipalComponent],
  templateUrl: './pessoa-details.component.html',
  styleUrl: './pessoa-details.component.scss'
})
export class PessoaDetailsComponent {

  pessoaService = inject(PessoaServiceService);
  pessoa!: Pessoa;


}
