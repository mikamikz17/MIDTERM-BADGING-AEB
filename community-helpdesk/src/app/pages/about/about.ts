import { Component } from '@angular/core';
import { UpperCasePipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    UpperCasePipe,
    DatePipe
  ],
  templateUrl: './about.html'
})
export class AboutComponent {
  today = new Date();
}
