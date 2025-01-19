import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuestionService } from '../../../service/question.service';
import Swal from 'sweetalert2';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-view-quiz-questions',
  templateUrl: './view-quiz-questions.component.html',
  styleUrl: './view-quiz-questions.component.css'
})
export class ViewQuizQuestionsComponent implements OnInit{

  constructor(private _rout:ActivatedRoute, private _question:QuestionService, private _snak:MatSnackBar){}

  qId:any;
  qTitle:any;
  questions:any=[];

  ngOnInit(): void {
   
    this.qId = this._rout.snapshot.params['qid'];
    this.qTitle = this._rout.snapshot.params['title'];
    //alert(this.qId+' - '+this.qTitle);

    this._question.getQuestionsOfQuiz(this.qId).subscribe(
      (data)=>{
        this.questions=data;
      },
      (error)=>{
        console.log(error);
      }
    )
  }

  //delete question
  deleteQuestion(qid:any){
  
    Swal.fire({
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Delete',
      title: 'Are you sure , want to delete this question !!'
    }).then(
      (result)=>{

        if(result.isConfirmed){
          this._question.deleteQuestion(qid).subscribe(
            (data:any)=>{
 
              this._snak.open('Question Deleted','ok',{
                duration:3000
              });
                this.questions=this.questions.filter(
                  (q:any)=>q.quesId !=qid
                )
            },
            (error)=>{
              this._snak.open('Error in Deleted Question','ok',{
                duration:3000
              });
            }
          )
        }
      }
    )
  }

}
