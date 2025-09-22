import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { CampaingComponent } from './campaing/campaing.component';
// import { PnfComponent } from './pnf/pnf.component';
// import { HomeComponent } from './home/home.component';
// import { UserprofileComponent } from './userprofile/userprofile.component';

const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'register',
    component: RegisterComponent
  },
  {
    path:'',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'campaing',
    component: CampaingComponent
  },
  // {
  //   path: 'userprofile',
  //   component: UserprofileComponent
  // },
  // {
  //   path: '**',
  //   component: PnfComponent
  // },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }