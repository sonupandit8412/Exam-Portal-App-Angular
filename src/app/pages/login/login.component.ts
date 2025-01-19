import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { LoginService } from '../../service/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(private snack:MatSnackBar,private login:LoginService,private router:Router){}

  loginData={
    username:'',
    password:''
  }

  formSubmit(){
    console.log('Login form submitted.....!!');

    if(this.loginData.username==null || this.loginData.username.trim()==''){
       this.snack.open('Username is required !! ','ok',{
        duration:3000,
       });
       return;
    }

    if(this.loginData.password==null || this.loginData.password.trim()==''){
      this.snack.open('Password is required !! ','ok',{
       duration:3000,
      });
      return;
   }

    this.login.generateToken(this.loginData).subscribe(
      (data:any)=>{
        console.log('Sucess');
        console.log('data: '+data);

        //login...
        this.login.loginUser(data.token);


        this.login.getCurrentUser().subscribe(
          (user: any) => {
            console.log('inside Current user');
            console.log('Current user:- ' + user);
            this.login.setUser(user);
        
            //protect using angular gard
            //redirect ADMIN Dash board
            if(this.login.getUserRole()=="ADMIN"){
              this.login.loginStatusSubject.next(true);
              //admin page
              //alert("Admin"+);
              //window.location.href="/admin";
              this.router.navigate(['admin']);

            }else if(this.login.getUserRole()=="NORMAL"){
              //user page
              //alert("User");
              //window.location.href='/user-dashboard';
              this.router.navigate(['user-dashboard/0']);
              this.login.loginStatusSubject.next(true);
                
            }else{
              alert('Invalid'+ this.login.getUser());
              this.login.logout();
               // location.reload();
               
            }
        
            //redirect NORMAL Dash board
          } 
        );


    /*    this.login.getCurrentUser().subscribe((user:any)=>{
          console.log('inside Current user');
            
          (user:any)=>{
             console.log('Current user:- '+user);
            this.login.setUser(user);
           

            //redirect ADMIN Dash board


            //redirect NORMAL Dash board
            
          }
        }); */


      },
      (error)=>{
        console.log("Error");
        console.log(error);
        this.snack.open('Invalid Details !! try again','ok',
          {
            duration: 3000,
          }
        );
      }
    )


  }

}
