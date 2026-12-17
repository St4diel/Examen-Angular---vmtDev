import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Auth } from '../../core/services/auth';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  private router = inject(Router);
  private auth = inject(Auth);

  logout(): void{
    const cerrarSesion = () => this.router.navigate(['/login']);
    this.auth.logout().subscribe({ next: cerrarSesion, error: cerrarSesion});
  }
}
