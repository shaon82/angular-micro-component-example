import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import {NavigationEnd, Router, RouterOutlet} from '@angular/router';


import { environment } from '../environments/environment';
import { LoaderComponent } from './shared/common-components/loader/loader.component';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoaderComponent, CommonModule],
  templateUrl: './app.html',
  standalone: true,
  styleUrl: './app.scss'
})
export class App implements OnInit {
  ngOnInit(): void {
    console.log("App is run")
  }
 


}


