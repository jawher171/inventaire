import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MainLayout } from '../../layout/main-layout/main-layout';

@Component({
  selector: 'app-landing',
  imports: [MainLayout, RouterLink],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {

}
