import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { QuizService } from '../../../service/quiz.service';
import { CategoryService } from '../../../service/category.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-update-quiz',
  templateUrl: './update-quiz.component.html',
  styleUrl: './update-quiz.component.css'
})
export class UpdateQuizComponent implements OnInit{

  constructor(private _router:ActivatedRoute, private _quiz:QuizService, private _cat:CategoryService
    ,private _rout:Router
  ){}

  qId=0;
  quiz:any;
  categories:any;

  ngOnInit(): void {
    this.qId = +this._router.snapshot.params['qid']; // Note: 'qid' should match the path param name in the route config
    //alert(this.qId);

    this._quiz.getQuiz(this.qId).subscribe(
      (data:any)=>{
        this.quiz=data;
        console.log(data);
      },
      (error)=>{
        console.log(error);
      }
    );

    this._cat.categories().subscribe(
      (data:any)=>{
        this.categories=data;
      },
      (error)=>{
        console.log('Error in loading category....')
      }
    )

  }

  //update form
  public updateData(){

    this._quiz.updateQuiz(this.quiz).subscribe(
      (data)=>{
        Swal.fire("Updated !!",'Data updated..','success')
        .then((e)=>{
          this._rout.navigate(['/admin/quizzes']);
        })
        ;
      },
      (error)=>{
        Swal.fire("Error !!",'Error while Data update..','error');
      }
    )
  }
}
