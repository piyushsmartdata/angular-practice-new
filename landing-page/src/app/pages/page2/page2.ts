import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-page2',
   imports: [RouterLink,FormsModule],
  templateUrl: './page2.html',
  standalone:true,
  styleUrl: './page2.css'
})
export class Page2 {
user = {
    name: '',
    email: '',
    password: ''
  };

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('User Data:', this.user);
      alert('Form submitted successfully!');
      form.resetForm();
    }
  }
}
