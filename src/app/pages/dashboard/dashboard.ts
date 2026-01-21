import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MainLayout } from '../../layout/main-layout/main-layout';

@Component({
  selector: 'app-dashboard',
  imports: [MainLayout, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
