import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-studentform',
  imports: [ReactiveFormsModule],
  templateUrl: './studentform.html',
  styleUrl: './studentform.scss'
})
export class Studentform {
  studentForm !:FormGroup;
  constructor(private fb:FormBuilder){

  }
  
  ngOnInit():void{
    this.studentForm = this.fb.group({
      name:['',[Validators.required]],
      email:['',[Validators.required,Validators.email]],
      courses:this.fb.array([])
    })
  }

  get courses():FormArray{
    return this.studentForm.get('courses') as FormArray;
  }

  addCourse(){
    const courseGroup = this.fb.group({
      courseName:['',[Validators.required]],
      courseDuration:['',[Validators.required]]
    })
    this.courses.push(courseGroup);
  }

  deleteCourse(idx:number){
    this.courses.removeAt(idx);
  }

  onSubmit(){
    if(this.studentForm.valid){
      console.log(this.studentForm.value)
    }
    else{
      this.studentForm.markAllAsTouched();
      return;
    }
  }


}
