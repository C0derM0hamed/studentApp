import { Component } from '@angular/core';
import { Istudent } from '../../models/istudent';
import { MatButtonModule } from '@angular/material/button';
import {MatCardModule} from '@angular/material/card'
@Component({
  selector: 'app-student',
  imports: [MatButtonModule, MatCardModule],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student {
  student:Istudent={
    id:1,
    name:'mohamed',
    age:23,
    photoUrl:'images/mo.jpg'  
  }
   student2:Istudent={
    id:2,
    name:'mostafa',
    age:24,
    photoUrl:'images/mo.jpg'  
  }
}
