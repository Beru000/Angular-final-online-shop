import { ChangeDetectorRef, Component } from '@angular/core';
import { MyAPIs } from '../my-apis';
import { RouterLink, RouterModule } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-profile',
  imports: [RouterModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  constructor(private myapi: MyAPIs, private cdr: ChangeDetectorRef, private cookie: CookieService) {
    this.getUser()
  }
  public userData: any
  getUser() {
    this.myapi.getUserData().subscribe((data: any) => {
      this.userData = data
      this.cdr.detectChanges()
    })
  }

  logOutUser() {
    this.cookie.delete("user")
    window.location.href = "/";
  }

}
