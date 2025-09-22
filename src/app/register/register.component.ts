import { ChangeDetectorRef, Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  formData: any = {};
  // uid: any;
  name: any;
  phone: any;
  email: any;
  address: any;
  password: any;
  registerResponseMessage: any;

  constructor(private AuthService: AuthService, private cdr:ChangeDetectorRef,private router:Router) {}
  registerdetails(){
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
          this.registerResponseMessage = 'Registerd successful';
          this.router.navigateByUrl('login');
        } else {
          this.registerResponseMessage = 'Registration failed'; // Set an appropriate message for other cases
        }
      },
      (error: any) => {
        console.error(error);
        this.registerResponseMessage = 'An error occurred';
      }
    );

  }
  ngOnInit(): void{
  }
  registerForm = new FormGroup({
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
    console.log(this.registerForm);

    // this.authService.registerUser().subscribe(res -> {
    //   console.log(res);
    // })
  }
  // get UserID(): FormControl{
  // //   return this.registerForm.get("userid") as FormControl;
  // }
  get Name(): FormControl{
    return this.registerForm.get("name") as FormControl;
  }
  get Phone(): FormControl{
    return this.registerForm.get("phone") as FormControl;
  }
  get Email(): FormControl{
    return this.registerForm.get("email") as FormControl;
  }
  get Address(): FormControl{
    return this.registerForm.get("address") as FormControl;
  }
  get Password(): FormControl{
    return this.registerForm.get("password") as FormControl;
  }
}

