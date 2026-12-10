import { Routes } from '@angular/router';
import { VenueListComponent } from './components/venue-list/venue-list.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { KitchenPanelComponent } from './components/kitchen-panel/kitchen-panel.component';
import { CartComponent } from './components/cart/cart.component';
import { VenueDetailComponent } from './components/venue-detail/venue-detail.component';
import { OrdersComponent } from './components/order/order.component';
import { ProfileComponent } from './components/profile/profile.component';
import { AdminRegisterOwnerComponent } from './components/admin/register-owner.component';
import { CreateVenueComponent } from './components/create-venue/create-venue.component';
import { ManageVenueComponent } from './components/manage-venue/manage-venue.component';
import { SupportComponent } from './components/support/support.component';
import { LandingComponent } from './components/landing-component/landing.component';
import { guestGuard } from './guards/guest.guard';
import { OrderHistoryComponent } from './components/order-history/order-history.component';
import { ActivateComponent } from './components/activate/activate.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { TractionComponent } from './components/traction/traction.component';
import { AboutComponent } from './components/about/about.component';
import { TwoFactorVerifyComponent } from './components/two-factor-verify/two-factor-verify.component';
import { DeliveryComponent } from './components/delivery/delivery.component';
import { AdminDeliveriesComponent } from './components/admin/admin-deliveries.component';
import { AdminWalletsComponent } from './components/admin/admin-wallets.component';
import { AdminManageComponent } from './components/admin/admin-manage.component';
import { WalletComponent } from './components/wallet/wallet.component';

export const routes: Routes = [
  { path: '', component: LandingComponent,canActivate: [guestGuard] },
  { path: 'venues', component: VenueListComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'kitchen', component: KitchenPanelComponent },
  { path: 'cart', component: CartComponent },
  { path: 'venue/:id', component: VenueDetailComponent},
  { path: 'orders', component: OrdersComponent},
  { path: 'profile', component: ProfileComponent},
  { path: 'admin', component:AdminRegisterOwnerComponent},
  { path: 'admin/deliveries', component: AdminDeliveriesComponent },
  { path: 'delivery', component: DeliveryComponent },
  { path: 'wallet', component: WalletComponent },
  { path: 'admin/wallets', component: AdminWalletsComponent },
  { path: 'admin/manage', component: AdminManageComponent },
  { path: 'create-venue', component:CreateVenueComponent},
  { path: 'manage-venue/:id', component:ManageVenueComponent},
  { path: 'support', component:SupportComponent},
  {path: 'order-history', component:OrderHistoryComponent},
  {path: 'activate', component: ActivateComponent},
  { path: '2fa-verify', component: TwoFactorVerifyComponent, canActivate: [guestGuard] },
  { path: 'login', component: LoginComponent, canActivate: [guestGuard] },
  { path: 'forgot-password', component: ForgotPasswordComponent, canActivate: [guestGuard] },
  { path: 'traction', component: TractionComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: 'venues' }
];