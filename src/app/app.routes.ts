import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Productos } from './pages/productos/productos';
import { Clientes } from './pages/clientes/clientes';
import { Vendedores } from './pages/vendedores/vendedores';
import { Configuracion } from './pages/configuracion/configuracion';
import { MainLayout } from './layout/main-layout/main-layout';

export const routes: Routes = [
  { path: 'login', component: Login},
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', redirectTo: 'productos', pathMatch: 'full'},
      { path: 'productos', component: Productos},
      { path: 'clientes', component: Clientes},
      { path: 'vendedores', component: Vendedores},
      { path: 'configuracion', component: Configuracion},
    ]
  },
  { path: '**', redirectTo: 'login'}
];
