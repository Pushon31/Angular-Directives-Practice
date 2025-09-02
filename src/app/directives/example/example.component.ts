import { Component } from '@angular/core';

@Component({
  selector: 'app-example',
  templateUrl: './example.component.html',
  styleUrls: ['./example.component.scss']
})
export class ExampleComponent {

  // ngif
isLoggedIn = true;

status = 1;

changeStatus(){
  this.status = this.status < 3 ? this.status + 1 : 1;
}

// ngFor

Letters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];

//ngSwitch

role = "user"

//ngStyle
isActive = true;
fontSize = 20;

toggleActive(){
  this.isActive = !this.isActive;
}
increaseFontSize(){
  this.fontSize += 5;
}
decreaseFontSize(){
  this.fontSize -= 5;
}

// ngClass
 isActive2 = true;

 toggleActive2(){
  this.isActive2 = !this.isActive2;
 }






}
