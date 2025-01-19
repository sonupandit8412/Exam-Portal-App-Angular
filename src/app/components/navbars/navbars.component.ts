import { Component, OnInit } from '@angular/core';
import { LoginService } from '../../service/login.service';

@Component({
  selector: 'app-navbars',
  templateUrl: './navbars.component.html',
  styleUrl: './navbars.component.css'
})
export class NavbarsComponent implements OnInit{

  isLoggedIn=false;
  user=null;

  constructor(public login:LoginService){}

  ngOnInit():void{
    this.isLoggedIn=this.login.isLoggedIn();
    this.user=this.login.getUser();

    this.login.loginStatusSubject.asObservable().subscribe((data)=>{
      this.isLoggedIn=this.login.isLoggedIn();
      this.user=this.login.getUser();
    });
  }

  public logout(){
    this.login.logout();
    // this.isLoggedIn=false;
    // this.user=null;
    window.location.reload();
  }

}
