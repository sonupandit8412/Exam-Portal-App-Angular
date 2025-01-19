import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  public loginStatusSubject=new Subject<boolean>();

  constructor(private http:HttpClient) { }


  //get current user
  public getCurrentUser(){

    return this.http.get(`${baseUrl}/current-user`)
  }



  //generate token
  public generateToken(loginData: any){
 
    return this.http.post(`${baseUrl}/generate-token`,loginData);
  }
 

//login user set token in user storage
 public loginUser(token: string): boolean {
  localStorage.setItem('token', token);
 // this.loginStatusSubject.next(true);
  return true;
 }

//isLogin: user is login or not
 public isLoggedIn(){
   let tokenStr=localStorage.getItem("token");

   if(tokenStr==undefined || tokenStr=='' || tokenStr==null){
    return false;
   }else{
    return true;
   }
 }


 //Logout: Remove token
 public logout(){
  localStorage.removeItem('token');
  return true;
 }

 //get token
 public getToken(){
  return localStorage.getItem('token'); 
 }

 //set user details
 public setUser(user:any){
  console.log(user);
  localStorage.setItem('user',JSON.stringify(user));
 }

 //get user
 public getUser(){
  let userStr=localStorage.getItem('user');

  if(userStr!=null){
    return JSON.parse(userStr);
  }else{
    this.logout();
    return null;
  }
 }

//get user role
public getUserRole(){
  let user=this.getUser();

  return user.authorities[0].authority;
}









  // public loginUser(token){
  //   localStorage.getItem('token',token);
  //   return true;
  // }
}
