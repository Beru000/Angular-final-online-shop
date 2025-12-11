import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MyAPIs {
  constructor(private http: HttpClient, private cookie: CookieService) { }
  getCategories() {
    return this.http.get("https://api.everrest.educata.dev/shop/products/categories")
  }

  getBrands() {
    return this.http.get("https://api.everrest.educata.dev/shop/products/brands")
  }

  getProducts() {
    return this.http.get("https://api.everrest.educata.dev/shop/products/all?page_index=1&page_size=38")
  }

  public categoryTr: Subject<any> = new Subject()
  public brandTr: Subject<any> = new Subject()
  public fullFilterTr: Subject<any> = new Subject()

  filterCategory(id: any) {
    return this.http.get(`https://api.everrest.educata.dev/shop/products/category/${id}?page_index=1&page_size=38`)
  }

  filterBrand(name: any) {
    return this.http.get(`https://api.everrest.educata.dev/shop/products/brand/${name}?page_index=1&page_size=38`)
  }

  filterAll(item: any) {
    return this.http.get(`https://api.everrest.educata.dev/shop/products/search?page_index=1&page_size=38&category_id=${item.catID}&brand=${item.brName}&rating=${item.rating}&price_min=${item.minPr}&price_max=${item.maxPr}`)
  }

  signUp(info: any) {
    return this.http.post("https://api.everrest.educata.dev/auth/sign_up", info)
  }

  signInAPI(info: any) {
    return this.http.post("https://api.everrest.educata.dev/auth/sign_in", info)
  }

  getCart() {
    return this.http.get("https://api.everrest.educata.dev/shop/cart", { headers: { Authorization: `Bearer ${this.cookie.get("user")}` } })
  }

  getProductByID(id: any) {
    return this.http.get(`https://api.everrest.educata.dev/shop/products/id/${id}`)
  }

  deleteCartItem(id: any) {
    return this.http.delete("https://api.everrest.educata.dev/shop/cart/product", {
      body: { id },
      headers: { Authorization: `Bearer ${this.cookie.get("user")}` }
    })
  }

  deleteCart() {
    return this.http.delete("https://api.everrest.educata.dev/shop/cart", {
      headers: { Authorization: `Bearer ${this.cookie.get("user")}` }
    })
  }

  checkout() {
    return this.http.post("https://api.everrest.educata.dev/shop/cart/checkout", {}, { headers: { Authorization: `Bearer ${this.cookie.get("user")}` } })
  }

  createCart(item: any) {
    return this.http.post("https://api.everrest.educata.dev/shop/cart/product",
      item,
      { headers: { Authorization: `Bearer ${this.cookie.get("user")}` } })
  }

  updateCart(item: any) {
    return this.http.patch("https://api.everrest.educata.dev/shop/cart/product", item, {
      headers: { Authorization: `Bearer ${this.cookie.get("user")}` }
    })
  }

  getUserData() {
    return this.http.get("https://api.everrest.educata.dev/auth", { headers: { Authorization: `Bearer ${this.cookie.get("user")}` } })
  }

  signOut() {
    return this.http.post("https://api.everrest.educata.dev/auth/sign_out", {})
  }
}
