import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ApiRequestEntity } from '../../../shared/helpers/ApiRequestEntity';
import { ApiService } from '../../service/api.service';
import { AuthService } from './authService';
import { ToastrService } from 'ngx-toastr';
import { error } from 'highcharts';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {
  toastr = inject(ToastrService);
  constructor(private router: Router, private authservice: AuthService) {}
  private fb = inject(FormBuilder);

  hidePassword = true;

  loginForm = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  onSubmit() {
    if (this.loginForm.valid) {
      const requestObj = new ApiRequestEntity({
        userName: 'John',
        schoolEiin: '123456',
        requestData: {
          USERNAME: this.loginForm.getRawValue().username,
          PASSWORD: this.loginForm.getRawValue().password,
        },
      });
      console.log('Submitvalue:', this.loginForm.getRawValue());
      // call Auth API here

      this.authservice.verifyUserPass(requestObj).subscribe({
        next: (res) => {
          console.log('success1:', res);
          if (res.Success && res.ResponseData?.TOKEN_STRING) {
            localStorage.setItem('authToken', res.ResponseData.TOKEN_STRING);
            this.toastr.success(res.Message, 'Success');
            this.router.navigate(['/home']);
          } else {
            this.toastr.error(res.Error || res.Message);
          }
        },
        error: (err) => {
          console.error('Login failed:', err);
          this.toastr.error(err.error.Message, 'Invalid');
        },
      });
    }
  }
}
