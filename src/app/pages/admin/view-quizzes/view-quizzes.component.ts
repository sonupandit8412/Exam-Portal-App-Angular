import { Component } from '@angular/core';
import { QuizService } from '../../../service/quiz.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-view-quizzes',
  templateUrl: './view-quizzes.component.html',
  styleUrl: './view-quizzes.component.css'
})
export class ViewQuizzesComponent {


   quizzes:any=[];
  //   {
  //   qId:23,
  //   title:'Basic Java Quize',
  //   description:'Core Java refers to the fundamental part of Java SE, where developers create desktop applications using basic Java concepts.',
  //   maxMarks:'50',
  //   numberOfQuestionss:'20',
  //   active:'',
  //   category:{
  //     title:'Programming'
  //   }
  // },
  // {
  //   qId:23,
  //   title:'Basic Java Quize',
  //   description:'Core Java refers to the fundamental part of Java SE, where developers create desktop applications using basic Java concepts.',
  //   maxMarks:'50',
  //   numberOfQuestionss:'20',
  //   active:'',
  //   category:{
  //     title:'Logial'
  //   }
  // }

//]

  constructor(private _quiz:QuizService){}

  ngOnInit():void{

    this._quiz.quizzes().subscribe(
      (data:any)=>{
        this.quizzes=data;
        console.log(this.quizzes);
      },
      (error)=>{
        console.log(error);
        Swal.fire('Error !!','Error in loading data !!','error');
      }
    )
  }

//delete quiz
deleteQuiz(qId:any){
 
Swal.fire({
  icon:'question',
  title:'Are you sure ?',
  confirmButtonText:'Delete',
  showCancelButton: true            
}).then((result)=>{

  if(result.isConfirmed){
    this._quiz.deleteQuiz(qId).subscribe(
      (data)=>{
    
        this.quizzes =this.quizzes.filter((quiz:any)=>quiz.qId!=qId)
        Swal.fire('Success','Quiz deleted !!','success');
      },
      (error)=>{
        Swal.fire('Error','Quiz not deleted !!','error');
      }
     )
  }

})

}


}
