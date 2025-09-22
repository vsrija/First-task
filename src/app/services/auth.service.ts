import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  loginUrl = "http://127.0.0.1:8000/Backend/singin/"
  

  constructor(private http: HttpClient) { }

  login(userData:any){
    return this.http.post(this.loginUrl,userData)
  }

  registerUrl = "http://127.0.0.1:8000/Backend/singup/"

  registerUser(userData:any){
    return this.http.post(this.registerUrl,userData);
  }

  emailUser(email: string): Observable<any> {
    const encodedEmail = encodeURIComponent(email); // URL-encode the email
    const url = `http://127.0.0.1:8000/Backend/getbyemail/${email}/`;
    console.log(email)
    return this.http.get(url);
    console.log(url)
  }

  updateUrl = "http://127.0.0.1:8000/Backend/update/1/"
  updateUser(id:any,upObj:any){
    return this.http.put('http://127.0.0.1:8000/Backend/update/'+id+"/",upObj);
  }

  getallurl = 'http://127.0.0.1:8000/Backend/getall/'
  getdata(){
    return this.http.get(this.getallurl);
  }
  campaingpostUrl = "http://127.0.0.1:8000/Backend/post/"
  campaingpost(userId:any){
    return this.http.post(this.campaingpostUrl,userId);
  }
  

}