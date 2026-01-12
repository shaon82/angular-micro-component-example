import { Component, OnInit } from "@angular/core";

@Component({
    selector:"st-class",
    templateUrl:"./stclass.html",
    standalone:true,
    styleUrl:"./stclass.scss",
    imports:[]
})

export class StClass implements OnInit{
    ngOnInit(): void {
        console.log("class is working");
    }

}