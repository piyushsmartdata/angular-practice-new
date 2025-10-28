import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.scss',
})
export class Form {
  userForm!: FormGroup;
  constructor(private fb: FormBuilder) {}
  ngOnInit(): void {
    this.userForm = this.fb.group({
      name: ['', Validators.required,Validators.minLength(3)],
      email:['',[Validators.required,Validators.email]],
      age:['',Validators.required],
      gender:['',Validators.required],
      contact_no:['',Validators.required]
    });
  }

  onSubmit(){
   
      console.log(this.userForm.value)
   
    
  }
}
