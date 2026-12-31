import { Component } from '@angular/core';
import { Accordion } from '../accordion/accordion';
import { Carousal } from '../carousal/carousal';

@Component({
  imports: [Accordion,Carousal],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
