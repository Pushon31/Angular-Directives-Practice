import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ParentComponent } from './component/parent/parent.component';
import { ChildComponent } from './component/child/child.component';
import { ShopkeeperComponent } from './component/shopkeeper/shopkeeper.component';
import { CustomerComponent } from './component/customer/customer.component';
import { ExampleComponent } from './directives/example/example.component';
import { HightlightDirective } from './directiveNotComponent/hightlight.directive';


@NgModule({
  declarations: [
    AppComponent,
    ParentComponent,
    ChildComponent,
    ShopkeeperComponent,
    CustomerComponent,
    ExampleComponent,
    HightlightDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
