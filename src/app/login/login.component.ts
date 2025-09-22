import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { error } from 'highcharts';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  formData: any = {}; // Initialize formData object
  // TaskserviceService: any;
  displayName="login";
  email:any;
  password:any;
  loginResponseMessage: any;
  Data:any;
  name: any;
  phone: any;
  address: any;
  emaildata: any;
  userprofileResponseMessage: any;
  logOut: any;
  UserProfile: any;
  Campaing: any;
  homeResponseMessage: any;
  isEditing = false;
  editedUser: any={};
  registerResponseMessage: any;
  Users: any;
  constructor( private AuthService: AuthService, private cdr: ChangeDetectorRef,private router:Router) { }
  redirectTostest(): void{
    this.router.navigate(['/register']);
  }
  logindetails() {
    const userData = {
      email: this.email,
      password: this.password,
    };

    this.AuthService.login(userData).subscribe(
      (data: any) => {
        console.log(data);
        if (data['Status'] === 200) {
          this.loginResponseMessage = 'login successful';
        } else {
          this.loginResponseMessage = 'failed';
        }
      },
      (error: any) => {
        console.error(error);
        this.loginResponseMessage = 'An error occurred';
      }
    );
  }
  login(){
    this.displayName="login";
  }
  view(){
    this.displayName="view";
  }
  profile(){
    this.displayName='profile';
    this.fetchUserDataByEmail();
  }
  fetchUserDataByEmail() {
    if (this.email) {
      this.AuthService.emailUser(this.email).subscribe(
        (data: any) => {
          this.emaildata = data.result;
          console.log(data.result);
          if (data['status'] === 200) {
            this.userprofileResponseMessage = 'User profile fetched successfully';
          } else {
            this.userprofileResponseMessage = 'User profile fetch failed';
          }
        },
        (error: any) => {
          console.error('Error fetching user data:', error);
          this.userprofileResponseMessage = 'Error fetching user profile';
        }
      );
    } else {
      this.userprofileResponseMessage = 'Please provide an email address';
    }
  }
  homedetails() {
    const userData = {
      LogOut: this.logOut,
      UserProfile: this.UserProfile,
      Campaign: this.Campaing
    };
    this.AuthService.login(userData).subscribe(
      (data: any) => {
        console.log(data);
        if (data['Status'] === 200) {
          this.homeResponseMessage = ' successful';
          this.router.navigateByUrl("login");
        } else {
          this.homeResponseMessage = ' failed';
        }
      },
      (error: any) => {
        console.error(error);
        this.homeResponseMessage = 'An error occurred';
      }
    );
  }
  switchToEditView(user: any) {
    this.displayName="edit";
    this.isEditing = true;
    this.editedUser = { ...user }; // Make a copy of the user object for editing
  }
  // loadUsers(): void {
  //   this.displayName='loadUsers';
  //     this.AuthService.getdata().subscribe(
  //       (data: any) => {
  //         this.Users = data.result; // Assign the retrieved user data to the array
  //         console.log(data);
  //       },
  //       (error: any) => {
  //         console.error('Error fetching user data:', error);
  //       }
  //     );
  //   }

  ngOnInit(): void {
    // this.logindetails();
  }
  loginForm = new FormGroup({
    email: new FormControl("",[
      Validators.required,
      Validators.email]),
    password: new FormControl("",[
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(8),
      ])
  })
  loginSubmited(){
    console.log(this.loginForm);
  }
  get Email(): FormControl{
    return this.loginForm.get("email") as FormControl;
  }
  get Password(): FormControl{
    return this.loginForm.get("password") as FormControl;
  }
  updatedetails(){
    const userData={
      name: this.name,
      phone: this.phone,
      email: this.email,
      address: this.address,
      password: this.password,
    }
    console.log(userData);

    this.AuthService.registerUser(userData).subscribe(
      (data: any) => {
        console.log(data);
  
        if (data['Status'] === 200) {
          this.registerResponseMessage = 'Updated successful';
        } else {
          this.registerResponseMessage = 'Updation failed'; // Set an appropriate message for other cases
        }
      },
      (error: any) => {
        console.error(error);
        this.registerResponseMessage = 'An error occurred';
      }
    );

  }
  userToUpdate = {
    id: 0,
    name: '',
    phone: '',
    email: '',
    address: '',
    password: '',
  }
  updateUser() {
    // Assuming you have a service to handle data operations
    this.AuthService.updateUser(this.editedUser.id, this.editedUser).subscribe(
      response => {
        this.registerResponseMessage = "Profile updated successfully";
        this.fetchUserDataByEmail();
        this.exitEditMode();
        console.log(response);
        this.displayName = 'profile'; // Switch back to profile view
      },
      error => {
        console.error('Error updating user:', error);
        // Handle error messages or display an error to the user
      }
    );
  }
  exitEditMode() {
    this.displayName='login';
  }
  
  updateForm = new FormGroup({
    name: new FormControl("",[
      Validators.required,
      Validators.minLength(3),
      Validators.pattern('[a-zA-Z].*'),
    ]),
    phone: new FormControl("",[
      Validators.required,
      Validators.minLength(9),
      Validators.maxLength(9),
      Validators.pattern('[0-9]*'),
    ]),
    email: new FormControl("",[
      Validators.required,
      Validators.email]),
    address: new FormControl("",[
      Validators.required,
      Validators.minLength(3),
    ]),
    password: new FormControl("",[
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(8),
    ])
  });

  registerSubmited(){
    console.log(this.updateForm);

  }
  get Name(): FormControl{
    return this.updateForm.get("name") as FormControl;
  }
  get Phone(): FormControl{
    return this.updateForm.get("phone") as FormControl;
  }
  get Address(): FormControl{
    return this.updateForm.get("address") as FormControl;
  }
}
