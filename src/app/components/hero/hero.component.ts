import { Component, AfterViewInit } from '@angular/core';
import {
  trigger,
  style,
  animate,
  transition
} from '@angular/animations';
import Typed from 'typed.js';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css'],
  animations: [
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(40px)' }),
        animate(
          '800ms ease-out',
          style({ opacity: 1, transform: 'translateY(0)' })
        )
      ])
    ])
  ]
})
export class HeroComponent implements AfterViewInit {
ngAfterViewInit() {
    new Typed('#typing', {
      strings: [
        'MEAN Full Stack Developer',
        'Angular Specialist',
        'Node.js Backend Developer'
      ],
      typeSpeed: 60,
      backSpeed: 40,
      loop: true
    });
  }
}
