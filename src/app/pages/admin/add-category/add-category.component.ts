import { Component } from '@angular/core';
import { CategoryService } from '../../../service/category.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-category',
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.css'
})
export class AddCategoryComponent {

  category:any={
    title:'',
    description:''
  }

  constructor(private _category:CategoryService, private _snack:MatSnackBar){}

  formSubmit(){
     
    if(this.category.title.trim()=='' || this.category.title==null){
 
      this._snack.open("Title Required",'ok',{
        duration:3000
      })
      return;
    }

    this._category.addCategory(this.category).subscribe(

      (data:any)=>{
        this.category.title='';
        this.category.description='';
        Swal.fire("Success !!","Catogery added successfully !!",'success');
      },
      (error)=>{
        console.log(error);
        Swal.fire("Error !!","server error !!",'error');
      }
    )
  }

}
