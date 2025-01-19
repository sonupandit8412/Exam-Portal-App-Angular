import { LocationStrategy } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuestionService } from '../../../service/question.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-start',
  templateUrl: './start.component.html',
  styleUrl: './start.component.css'
})
export class StartComponent implements OnInit{

  qid:any;
  questions:any;
  

  marksGot=0;
  correctAnswers=0;
  attempted=0;

  timer:any;

  isSubmit=false;

  constructor(private _locationSt:LocationStrategy, private _rout:ActivatedRoute, private _question:QuestionService){}

  ngOnInit(): void {
      this.preventBackButton();
      this.qid=this._rout.snapshot.params['qid'];
      this.loadQuestions();
  }

  preventBackButton(){
    history.pushState(null,'',location.href);
    this._locationSt.onPopState(
      ()=>{
          history.pushState(null,'',location.href);
      }
    )
  }

  loadQuestions(){
    this._question.getQuestionsOfQuizForTest(this.qid).subscribe(
      (data:any)=>{
        this.questions=data;
        console.log(this.questions);
        
        this.timer = this.questions.length * 2 * 60; // Initialize the timer here
         
        this.questions.forEach((q:any) => {
           
          q['givenAnswer'] = '';
        });
        this.startTimer();
      },
      (error)=>{
        console.log(error);
        Swal.fire('Error','Error in loading question of quiz','error');
      }
    )
  }

  //submitquiz
  submitQuiz(){
    Swal.fire({
      title: "Do you want to Submit the Quiz?",      
      showCancelButton: true,
      confirmButtonText: "Submit",      
      icon: 'question'
    }).then(
      (e)=>{
        if(e.isConfirmed){
          //confirmed
           
           this.evelQuiz();
        }
      }
    )
  }

  startTimer(){
    let t=window.setInterval(()=>{

      if(this.timer<=0){
         
        clearInterval(t);
        this.evelQuiz();
      }else{
        this.timer--;
      }

    },1000);
  }

  getFormatedTime(){
    let mm=Math.floor(this.timer/60);
    let ss=this.timer- mm*60;

    return `${mm} min : ${ss} sec`;
  }

  evelQuiz(){

     this._question.evalQuiz(this.questions).subscribe(
      (data:any)=>{
        console.log(data);
        this.marksGot=parseFloat(Number(data.marksGot).toFixed(2));
        this.correctAnswers=data.correctAnswers;
        this.attempted=data.attempted;
      },
      (error)=>{
        console.log(error);
      }
     )


     this.isSubmit=true;
    // this.questions.forEach(
    //   (q:any)=>{
    //       if(q.givenAnswer==q.answer){
    //         this.correctAnswers++;
    //         let marksSingle=this.questions[0].quiz.maxMarks/this.questions.length;
    //         this.marksGot+=marksSingle;
    //       }
         
    //       if(q.givenAnswer.trim()!=''){
    //         this.attempted++;
    //       }
    //   }
    //  )

     console.log('Correct Ans:- '+this.correctAnswers);
     console.log('Marks Got:- '+this.marksGot);
     console.log('Attempted: '+this.attempted);
     console.log(this.questions);
  }


  printPage(){
    window.print();
  }


}
