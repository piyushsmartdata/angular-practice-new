import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Console } from 'console';

@Component({
  selector: 'app-form-reactive',
  imports: [ReactiveFormsModule],
  standalone: true,
  templateUrl: './form-reactive.html',
  styleUrls: ['./form-reactive.scss'],
})

export class FormReactive implements OnInit {
  // loginForm!: FormGroup;

  // constructor(private fb: FormBuilder) {}

  // ngOnInit(): void {
  //   this.loginForm = this.fb.group({
  //     email: ['', [Validators.required, Validators.email]],
  //     password: ['', [Validators.required, Validators.minLength(8), Validators.pattern("")]],
  //   });
  // }
  
  // onSubmit(): void {
  //   if (this.loginForm.valid) {
  //     console.log('Form Data:', this.loginForm.value);
  //   } else {
  //     console.log('Error occurred!');
  //     this.loginForm.markAllAsTouched();
  //   }
  // }

  loginForm!: FormGroup;
  constructor(private fb: FormBuilder){

  }
  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email:['',[Validators.required,Validators.email]],
      password:['',[Validators.required, Validators.minLength(8)]]
    })
  }

  onSubmit():void{
    if(this.loginForm.valid){
      console.log('Form Data'+ this.loginForm.value)
    }
    else{
      console.log("Error Occured");
      this.loginForm.markAllAsTouched();
    }
  }
}
