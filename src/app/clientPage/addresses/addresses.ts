import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputTextBox } from '../../shared/common-components/input-types/input-text-box/input-text-box';

@Component({
  selector: 'app-addresses',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextBox
  ],
  templateUrl: './addresses.html',
  styleUrl: './addresses.scss'
})
export class Addresses implements OnInit {

  @Input() frmGroup: FormGroup



  ngOnInit(): void {
    
  }

}
