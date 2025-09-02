import { Component, OnInit } from '@angular/core';
import { CusShopServiceService } from 'src/app/service/cus-shop-service.service';

@Component({
  selector: 'app-shopkeeper',
  templateUrl: './shopkeeper.component.html',
  styleUrls: ['./shopkeeper.component.scss']
})
export class ShopkeeperComponent implements OnInit {
  shopMess = "";

  constructor(private shopServ : CusShopServiceService){}


  ngOnInit(): void {
   this.shopServ.messageSource.subscribe(msg => {
      this.shopMess = msg;
    });
  }

  

}
