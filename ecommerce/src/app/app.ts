import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Accordion } from './accordion/accordion';
import { Carousal } from './carousal/carousal';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';

@Component({
  imports: [RouterOutlet, Navbar, Accordion, Carousal, Home, About, Contact],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ecommerce');
}
