import { Routes } from '@angular/router';
import { LoginComponent } from './components/layout/login/login.component';
import { PessoaListComponent } from './components/pessoa/pessoa-list/pessoa-list.component';
import { PessoaDetailsComponent } from './components/pessoa/pessoa-details/pessoa-details.component';
import { PessoaPostComponent } from './components/pessoa/pessoa-post/pessoa-post.component';

export const routes: Routes = [
    {path: "", redirectTo: "login", pathMatch: "full"},
    {path: "login", component: LoginComponent},
    {path: "list", component: PessoaListComponent},
    {path: "novo", component: PessoaPostComponent},
    {path: "edit/:id", component: PessoaDetailsComponent}
];
