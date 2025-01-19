import { Component } from '@angular/core';
import { CategoryService } from '../../../service/category.service';
import Swal from 'sweetalert2';
import { MatSnackBar } from '@angular/material/snack-bar';
import { QuizService } from '../../../service/quiz.service';

@Component({
  selector: 'app-add-quiz',
  templateUrl: './add-quiz.component.html',
  styleUrl: './add-quiz.component.css'
})
export class AddQuizComponent {

  categories:any=[];

  quizData:any={
    title:'',
    description:'',
    maxMarks:'',
    numberOfQuestionss:'',
    active:true,
    category:{
      cid:''
    }
  }

  
constructor(private _cat:CategoryService, private _snak:MatSnackBar,private _quiz:QuizService){}

ngOnInit():void{

  this._cat.categories().subscribe(
    (data:any)=>{
      //categories load
      this.categories=data;
      console.log(this.categories);
    },
    (error)=>{
      console.log(error);
      Swal.fire('Error !!',"Error in loading data from server.",'error');
    }
  );
}


 addQuiz() {
  console.log(this.quizData);

  if(this.quizData.title.trim()=='' || this.quizData.title==null){
    this._snak.open("Title Required...!!",'ok',{
      duration:3000
    });
    return;
  };
 alert(this.quizData.category.cid);
  //call server
  this._quiz.addQuize(this.quizData).subscribe(
    (data)=>{
      Swal.fire("Success",'Quiz is added !!','success');

      this.quizData={
        title:'',
        description:'',
        maxMarks:'',
        numberOfQuestionss:'',
        active:true,
        category:{
          cid:''
        }
      }
    },
    (error)=>{
      Swal.fire('Error !!','Error while adding quize.','error');
    }
  )

}

}
