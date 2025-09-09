import { Component, inject } from '@angular/core';
import { MdbFormsModule } from 'mdb-angular-ui-kit/forms';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [MdbFormsModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  email!: string;
  senha!: string;

  router = inject(Router);

  logar(){
    if(this.email == "admin" && this.senha == "admin"){
        this.router.navigate(['list']);      
    } else{
      alert("Email ou senha incorreto");
    }
  }


}
