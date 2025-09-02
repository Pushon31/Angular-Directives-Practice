import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CusShopServiceService {

  public messageSource = new BehaviorSubject<string>("What do you want to buy?");


  changeMessage(message : string){
    this.messageSource.next(message);
  }
}
