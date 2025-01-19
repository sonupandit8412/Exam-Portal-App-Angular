import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../../service/category.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-sidebar-user',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit{

  constructor(private _cat:CategoryService, private _snack:MatSnackBar){}

  categaries:any;

  ngOnInit(): void {
      
    this._cat.categories().subscribe(
      (data:any)=>{
        this.categaries=data;
      },
      (error)=>{
        this._snack.open('Error in loading category from server.','ok',{
          duration: 3000
        })
      }
    )
  }
}
