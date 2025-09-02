import { Component } from '@angular/core';
import { CusShopServiceService } from 'src/app/service/cus-shop-service.service';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.scss']
})
export class CustomerComponent {

  custMessage = "";

  // Injecting service to use it
   constructor (private custService :CusShopServiceService){}

   sendCusMess(){
    this.custService.changeMessage(this.custMessage);

   }

  //  saveCusMess(){
  //   this.custService.changeMessage
  //  }

}
