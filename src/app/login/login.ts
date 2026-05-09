import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  // constructor(private router: Router) {}
   private router = inject(Router);

  callme() {
    this.router.navigate(['/todo']);
  }

}
