import { ChangeDetectorRef, Component } from '@angular/core';
import { MyAPIs } from '../my-apis';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-side-filter',
  imports: [FormsModule],
  templateUrl: './side-filter.html',
  styleUrl: './side-filter.css',
})
export class SideFilter {
  constructor(private myapi: MyAPIs, private cdr: ChangeDetectorRef) {
    this.getCatList()
    this.getBrandList()
  }

  public categoryList: any
  getCatList() {
    this.myapi.getCategories().subscribe((data) => {
      this.categoryList = data
      console.log(data);
      this.cdr.detectChanges()
    })
  }
  public brandList: any
  getBrandList() {
    this.myapi.getBrands().subscribe((data) => {
      this.brandList = data
      console.log(this.brandList);
      this.cdr.detectChanges()
    })
  }

  public categoryId: any

  filterCat(id: any) {
    this.categoryId = id
    this.brandName = null;
    console.log(this.categoryId);
    this.myapi.categoryTr.next(this.categoryId)

  }

  public brandName: any

  filterBrand(name: any) {
    this.brandName = name
    console.log(this.brandName);
    this.myapi.brandTr.next(this.brandName)

  }

  public minPrice: any
  public maxPrice: any
  public rating: any

  filterAll() {
    let filterInfo = {
      categoryId: this.categoryId,
      brandName: this.brandName,
      minPrice: this.minPrice,
      maxPrice: this.maxPrice,
      rating: this.rating
    }
    console.log(filterInfo);
    this.myapi.fullFilterTr.next(filterInfo)
  }

  reset() {
    this.categoryId = null;
    this.brandName = null;
    this.myapi.fullFilterTr.next("")
  }

}
