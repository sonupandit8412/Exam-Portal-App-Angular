import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CategoryService } from '../../../service/category.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-view-categories',
  templateUrl: './view-categories.component.html',
  styleUrl: './view-categories.component.css'
})
export class ViewCategoriesComponent {

    categories:any=[];

    constructor(private _category:CategoryService){}

    ngOnInit():void{

      this._category.categories().subscribe(
        (data:any)=>{

          //
          this.categories=data;
          console.log(this.categories);
        },
        (error)=>{
          console.log(error);
          Swal.fire('Error !!','Error in loading data !!','error');
        }
      )
    }

}
