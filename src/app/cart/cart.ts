import { ChangeDetectorRef, Component } from '@angular/core';
import { MyAPIs } from '../my-apis';
import { ActivatedRoute, RouterLink } from "@angular/router";

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  constructor(private myapi: MyAPIs, private cdr: ChangeDetectorRef) {
    this.getCartInfo()
   
  }

  public cartItems: any[] = []
  public totalQuantity: any
  public totalPrice: any
  getCartInfo() {
    this.cartItems = [];
    this.myapi.getCart().subscribe((data: any) => {
      this.totalQuantity = data.total.quantity
      this.totalPrice = data.total.price.current
      data.products.forEach((cartItem: any) => {
        this.myapi.getProducts().subscribe((data: any) => {
          data.products.forEach((item: any) => {
            if (item._id == cartItem.productId) {
              console.log(item);
              item.quantity = cartItem.quantity;
              this.cartItems.push(item)
              console.log(this.cartItems);
            }
          })
          this.cdr.detectChanges()
        })
      })
      this.cdr.detectChanges()
    })
  }


  incQ(item: any) {
    item.quantity++
  }

  decQ(item: any) {
    item.quantity--
  }

  delItem(item: any) {
    this.myapi.deleteCartItem(item._id).subscribe(() => {
      this.getCartInfo();
    })

  }

  delCart() {
    this.myapi.deleteCart().subscribe(() => {
      this.getCartInfo()
      this.cdr.detectChanges()
    })
  }

  checkout() {
    this.myapi.checkout().subscribe(() => {
      this.getCartInfo()
      this.cdr.detectChanges()
    })
  }

  

}
