import { Routes } from '@angular/router';
import { Resenha } from './resenha/resenha';
import { Tropa } from './tropa/tropa';

export const routes: Routes = [
    {path:'resenha',component:Resenha},
    {path:'tropa',component:Tropa}
];
