import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MyAPIs } from '../my-apis';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-details',
  imports: [DatePipe],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  constructor(private prodID: ActivatedRoute, private myapi: MyAPIs, private cdr: ChangeDetectorRef) {
    this.getProdId()
    this.getProduct()
  }
  public ProdId: any
  public productInfo: any
  getProdId() {
    this.prodID.params.subscribe((data: any) => {
      console.log(data);
      this.ProdId = data
      this.productInfo = {
        "id": this.ProdId.id,
        "quantity": 1
      }
    })
  }

  incQ() {
    this.productInfo.quantity++
  }

  decQ() {
    this.productInfo.quantity--
  }

  public productData: any
  public activeImage: any


  setActImg(item: any) {
    this.activeImage = item
  }
  getProduct() {
    this.myapi.getProductByID(this.ProdId.id).subscribe((data: any) => {
      console.log(data)
      this.productData = data
      this.activeImage = this.productData.thumbnail
      this.cdr.detectChanges()
    })
  }



  addToCart() {
    this.myapi.getCart().subscribe({
      next: (cart: any) => {
        const existingProduct = cart.products.find((item: any) => item.productId === this.productInfo.id);

        if (existingProduct) {
          // Product exists, use its current quantity + 1
          this.productInfo.quantity = existingProduct.quantity + this.productInfo.quantity;
        }
        // If product doesn't exist, info.quantity stays as 1

        // Call update only ONCE, outside the loop
        this.myapi.updateCart(this.productInfo).subscribe({
          next: () => {
            console.log('Product added to cart');
          },
          error: (err) => console.error('Error updating cart:', err)
        });
      },
      error: (error) => {
        if (error.status === 409) {
          this.myapi.createCart(this.productInfo).subscribe({
            next: () => {
              console.log('Cart created with product');
            },
            error: (err) => console.error('Error creating cart:', err)
          });
        } else {
          console.error('Error checking cart:', error);
        }
      }
    });

  }
}
