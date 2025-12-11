import { ChangeDetectorRef, Component } from '@angular/core';
import { SideFilter } from "../side-filter/side-filter";
import { MyAPIs } from '../my-apis';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [SideFilter, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private myapi: MyAPIs, private cdr: ChangeDetectorRef) {
    this.getAllProducts()
    this.showinfo()
  }
  public allProducts: any
  getAllProducts() {
    this.myapi.getProducts().subscribe((data) => {
      this.allProducts = data
      console.log(this.allProducts);
      this.cdr.detectChanges()
    })
  }

  public categoryId: any
  public brandName: any
  public fullFilterInfo: any = {
    catID: "",
    brName: "",
    minPr: 1,
    maxPr: 9999,
    rating: 1
  }

  showinfo() {
    this.myapi.categoryTr.subscribe((data) => {
      this.categoryId = data
      if (this.categoryId == "all") {
        this.getAllProducts()
      }
      else {
        this.categoryFilter()
      }
    })
    this.myapi.brandTr.subscribe((data) => {
      this.brandName = data
      this.brandFilter()
    })
    this.myapi.fullFilterTr.subscribe((data) => {

      if (data) {
        if (data.categoryId && data.categoryId != "all") {
          this.fullFilterInfo.catID = data.categoryId
        }
        if (data.brandName) {
          this.fullFilterInfo.brName = data.brandName
        }
        if (data.minPrice) {
          this.fullFilterInfo.minPr = data.minPrice
        }
        if (data.maxPrice) {
          this.fullFilterInfo.maxPr = data.maxPrice
        }
        if (data.rating && data.rating > 0) {
          this.fullFilterInfo.rating = data.rating
        }
        this.fullFilter()
      }
      else {
        this.getAllProducts()
      }

    })
  }

  categoryFilter() {
    this.myapi.filterCategory(this.categoryId).subscribe((data) => {
      this.allProducts = data
      this.cdr.detectChanges()
    })
  }

  brandFilter() {
    this.myapi.filterBrand(this.brandName).subscribe((data) => {
      this.allProducts = data
      this.cdr.detectChanges()
    })
  }

  fullFilter() {
    this.myapi.filterAll(this.fullFilterInfo).subscribe((data) => {
      this.allProducts = data
      this.cdr.detectChanges()
    })
  }

  addToCart(id: any) {
    let info = {
      "id": id,
      "quantity": 1
    }

    this.myapi.getCart().subscribe({
      next: (cart: any) => {
        const existingProduct = cart.products.find((item: any) => item.productId === id);

        if (existingProduct) {
          // Product exists, use its current quantity + 1
          info.quantity = existingProduct.quantity + 1;
        }
        // If product doesn't exist, info.quantity stays as 1

        // Call update only ONCE, outside the loop
        this.myapi.updateCart(info).subscribe({
          next: () => {
            console.log('Product added to cart');
          },
          error: (err) => console.error('Error updating cart:', err)
        });
      },
      error: (error) => {
        if (error.status === 409) {
          this.myapi.createCart(info).subscribe({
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
