import { Component } from '@angular/core';
import { UserService } from '../../service/user.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import Swal from 'sweetalert2'

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {

  constructor(private userService:UserService, private snack:MatSnackBar){}

  public user={
    userName: '',
    password:'',
    firstname:'',
    lastName:'',
    email:'',
    phone:''
    
  }

  formSubmit(){
    console.log(this.user);

    if(this.user.userName=='' || this.user.userName==null){
      //alert("User is required");
      this.snack.open('User is required !!','ok',{
        duration: 2000,
        verticalPosition: 'top',
        horizontalPosition: "right"
      });
      return;
    }

    //add user userService
    this.userService.addUser(this.user).subscribe(
      (data:any)=>{
        //sucess
        console.log(data);
        //alert("success");
        Swal.fire('Successfully done !!',"User id is "+data.id,'success');
      },
      (error)=>{
       // error
       console.log(error);
       //alert('Something want wrong.....!!');
       this.snack.open('Something want wrong.....!! '+error,'ok',{
        duration: 2000
      });
      }
    )

  }
}
