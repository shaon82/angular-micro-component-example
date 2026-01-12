import {
  Component,
  OnInit,
  ViewChild,
  ViewContainerRef,
  Type,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';

import { Identity } from '../identity/identity';
import { Addresses } from '../addresses/addresses';
import { Contact } from '../contact/contact';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { InputTextBox } from '../../shared/common-components/input-types/input-text-box/input-text-box';

@Component({
  selector: 'app-client',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextBox],
  templateUrl: './client.html',
  styleUrl: './client.scss',
})
export class Client implements OnInit {
  @ViewChild('stepHost', { read: ViewContainerRef, static: true })
  stepHost!: ViewContainerRef;
  currentStep = 0;

  frmGroup: FormGroup;

  ngOnInit(): void {
    
    this.frmGroup = this.fb.group({
      id: [''],
      firstName: [''],
      lastName: [''],
      Addresses: this.fb.group({
        id: [''],
        street: [''],
        city: [''],
        state: [''],
        zipCode: [''],
      }),
      Contacts: this.fb.group({
        id: [''],
        email: [''],
        phone: [''],
      }),
    });

    this.loadStepComponent(this.currentStep);
  }

  constructor(private fb: FormBuilder) {}

  // form steps start here

  steps = [
    { label: 'Identity', disabled: false },
    { label: 'Address', disabled: false },
    { label: 'Contacts', disabled: false },
  ];

  disableBooleanList = signal(this.steps.map(() => false));

  goToStep(index: number): void {
    console.log('Going to step:', index);
    this.currentStep = index;
    this.loadStepComponent(index);
  }

  prevStep(): void {
    if (this.currentStep > 0) {
      this.currentStep--;
      this.loadStepComponent(this.currentStep);
    }
  }

  nextStep(): void {
    if (this.currentStep < this.steps.length - 1) {
      this.currentStep++;
      this.loadStepComponent(this.currentStep);
    }
  }

  private loadStepComponent(index: number): void {
    this.stepHost.clear();
    const componentMap: Record<number, Type<any>> = {
      0: Identity,
      1: Addresses,
      2: Contact,
    };
    const componentToLoad = componentMap[index];
    if (!componentToLoad) return;

    const ref = this.stepHost.createComponent(componentToLoad);

    if (index === 0) 
      ref.instance.frmGroup = this.frmGroup;
    if (index === 1)
      ref.instance.frmGroup = this.frmGroup.get('Addresses') as FormGroup;
    if (index === 2)
      ref.instance.frmGroup = this.frmGroup.get('Contacts') as FormGroup;
  }

  // form steps end here

  submit(): void {
    console.log('Form submitted');
    console.log(this.frmGroup.value);
  }
}
