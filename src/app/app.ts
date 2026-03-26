import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Student } from './components/student/student';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { MatSliderModule } from '@angular/material/slider';

@Component({
  selector: 'app-root',
  imports: [Student,Navbar,Footer,MatSliderModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('studentApp');
}
