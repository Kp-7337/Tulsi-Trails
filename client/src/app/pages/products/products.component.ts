import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { NgForOf, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [NgForOf, NgIf, RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  products: any[] = [];

  constructor(private pser: ProductService) { }

  ngOnInit() {
    this.pser.getProducts().subscribe((data: any) => {
      this.products = data;
    });
  }
}
