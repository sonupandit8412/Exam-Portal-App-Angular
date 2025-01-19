import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { QuizService } from '../../../service/quiz.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-instructions',
  templateUrl: './instructions.component.html',
  styleUrl: './instructions.component.css'
})
export class InstructionsComponent implements OnInit{

   qid:any;
   quiz:any;

  constructor(private _rout:ActivatedRoute, private _quiz:QuizService, private _router:Router){}

  ngOnInit(): void {
      this.qid=this._rout.snapshot.params['qid'];
       

      this._quiz.getQuiz(this.qid).subscribe(
        (data:any)=>{
          console.log(data);
          this.quiz=data;
        },
        (error)=>{
          alert('Error in loading quiz data');
        }
      )
  }

  startQuiz(){
    Swal.fire({
      title: "Do you want to start the Quiz?",      
      showCancelButton: true,
      confirmButtonText: "Start",      
      icon: 'question'
    }).then((result) => {
       
      if (result.isConfirmed) {
        
        this._router.navigate(['/start/'+this.qid])
        
      } 
    });
  }
}
