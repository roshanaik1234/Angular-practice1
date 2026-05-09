import { Component, signal } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(private router: Router) {}

  isLoginPage() {
    return this.router.url === '/login' || this.router.url === '';
  }
  callme(){
    alert("hello Roshan")
  }

  count:number=0
  Counter(value: string){
    if(value=="sum"){
       this.count++
    }else{
      if(this.count>0)
      this.count--
    }
    
  }

    handelChange(event: Event) {
    const input = event.target as HTMLInputElement;
    console.log("handelChange",input.value);
  }

     handelinput(event: Event) {
    const input = event.target as HTMLInputElement;
    console.log("handelinput",input.value);
  }

       handelclick(event: Event) {
    const input = event.target as HTMLInputElement;
    console.log("handelclick",input.value);
  }

       handelblur(event: Event) {
    const input = event.target as HTMLInputElement;
    console.log("handelblur",input.value);
  }

}
