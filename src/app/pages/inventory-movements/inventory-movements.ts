import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MainLayout } from '../../layout/main-layout/main-layout';

@Component({
  selector: 'app-inventory-movements',
  imports: [MainLayout, RouterLink],
  templateUrl: './inventory-movements.html',
  styleUrl: './inventory-movements.css',
})
export class InventoryMovements {

}
