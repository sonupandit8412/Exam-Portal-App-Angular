import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class QuizService {

  constructor(private _http:HttpClient) { }


  public quizzes(){

    return this._http.get(`${baseUrl}/quiz/`);
  }

  //add quiz
  public addQuize(quiz:any){
    return this._http.post(`${baseUrl}/quiz/`,quiz);
  }

  //delete quize
  public deleteQuiz(qId:any){

    return this._http.delete(`${baseUrl}/quiz/${qId}`);
  }

  //get one quiz 
  public getQuiz(qId:any){

    return this._http.get(`${baseUrl}/quiz/${qId}`);
  }

  //update quize
  public updateQuiz(quiz:any){
    
    return this._http.put(`${baseUrl}/quiz/`,quiz);
  }

  //get quizes of category
  public getQuizesOfCategory(cid:any){

    return this._http.get(`${baseUrl}/quiz/category/${cid}`);
  }

  //get active quizzes
  public getActiveQuizzes(){

    return this._http.get(`${baseUrl}/quiz/active`);
  }

  public getActiveQueazzesOfCategory(cid:any){

    return this._http.get(`${baseUrl}/quiz/category/active/${cid}`);
  }
}
