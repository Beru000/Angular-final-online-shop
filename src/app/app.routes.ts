import { Routes } from '@angular/router';
import { Home } from './home/home';
import { SideFilter } from './side-filter/side-filter';
import { Cart } from './cart/cart';
import { Details } from './details/details';
import { Profile } from './profile/profile';
import { blockProfileGuard } from './block-profile-guard';

export const routes: Routes = [
    { path: "", component: Home },
    { path: "sidefilter", component: SideFilter },
    { path: "cart", component: Cart, canActivate: [blockProfileGuard] },
    { path: "details/:id", component: Details },
    { path: "profile", component: Profile, canActivate: [blockProfileGuard] }
];
