import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MyAPIs } from '../my-apis';
import { CookieService } from 'ngx-cookie-service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-navbar',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  constructor(private myapi: MyAPIs, private cookie: CookieService) { }

  public formInfoIn: FormGroup = new FormGroup({
    email: new FormControl("", Validators.required),
    password: new FormControl("", Validators.required)
  })

  signIn() {
    this.myapi.signInAPI(this.formInfoIn.value).subscribe((data: any) => {
      this.cookie.set("user", data.access_token)
    })

  }


  public formInfo: FormGroup = new FormGroup({
    firstName: new FormControl("", [Validators.required, Validators.minLength(3)]),
    lastName: new FormControl("", [Validators.required, Validators.maxLength(25)]),
    age: new FormControl("", [Validators.required, Validators.min(10)]),
    email: new FormControl("", [Validators.required, Validators.email]),
    password: new FormControl("", [Validators.required, Validators.minLength(8), Validators.maxLength(20)]),
    address: new FormControl("", Validators.required),
    phone: new FormControl("+995", Validators.required),
    zipcode: new FormControl("", Validators.required),
    avatar: new FormControl("", Validators.required),
    gender: new FormControl("", Validators.required)
  })

  register() {
    console.log(this.formInfo.value);
    this.myapi.signUp(this.formInfo.value).subscribe()
  }

  public isSignUp: boolean = false

  toggleSignUp() {
    this.isSignUp = !this.isSignUp
  }

  public isActive: boolean = false

  toggleSignIn() {
    this.isActive = !this.isActive
    this.isSignUp = false
  }
}
