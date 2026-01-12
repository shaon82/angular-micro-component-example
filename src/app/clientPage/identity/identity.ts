import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { InputTextBox } from '../../shared/common-components/input-types/input-text-box/input-text-box';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-identity',
  imports: [CommonModule, ReactiveFormsModule, InputTextBox],
  templateUrl: './identity.html',
  styleUrl: './identity.scss',
  standalone: true,
})
export class Identity implements OnInit {
  
  @Input() frmGroup: FormGroup;
  
  ngOnInit(): void {}
}
