import { Component, OnInit, Optional } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuizService } from '../../../service/quiz.service';
import Swal from 'sweetalert2';
import { QuestionService } from '../../../service/question.service';
 
 
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
 

@Component({
  selector: 'app-add-question',
  templateUrl: './add-question.component.html',
  styleUrl: './add-question.component.css'
})
export class AddQuestionComponent implements OnInit{

  public Editor = ClassicEditor;

  qId:any;
  qTitle:any;
  question:any={
    quiz:{

    },
    content:'',
    option1:'',
    option2:'',
    option3:'',
    option4:'',
    answer:''
  }

  constructor(private _rout:ActivatedRoute, private _question:QuestionService){}

  ngOnInit(): void{

    this.qId=this._rout.snapshot.params['qid'];
    this.qTitle=this._rout.snapshot.params['title'];
    
    this.question.quiz['qId']=this.qId;
  }

   formSubmit(){
 

    if(this.question.content.trim()=='' || this.question.content==null){
      return;
    }

    if(this.question.option1.trim()=='' || this.question.option1==null){
      return;
    }

    if(this.question.option2.trim()=='' || this.question.option2==null){
      return;
    }

    this._question.addQuestion(this.question).subscribe(
      (data:any)=>{
        Swal.fire('Success !!','Question Added ','success');
        this.question.option1='',
        this.question.content='',
        this.question.option3='',
        this.question.option2='',
        this.question. answer=''
        this.question.option4=''
      },
      (error)=>{
        Swal.fire('Error !!','Error in Question Added ','error');
      }
    )


   }

}
