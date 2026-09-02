import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { NgIf } from '@angular/common';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [NgIf, RouterLink],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent implements OnInit {
  product: any;
  addingToCart = false;
  addedToCart = false;
  alreadyInCart = false;
  showToast = false;
  toastMsg = '';

  constructor(
    private route: ActivatedRoute,
    private pser: ProductService,
    private cartService: CartService,
    private authService: AuthService,
    private location: Location,
    private router: Router
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;

    this.pser.getSingleProduct(id).subscribe(async (data) => {
      this.product = data;
      // Check if already in cart
      if (this.authService.isLoggedIn()) {
        this.alreadyInCart = await this.cartService.isInCart(id);
      }
    });
  }

  async addToCart() {
    if (!this.authService.isLoggedIn) {
      alert('Please login first to add items to cart');
      this.router.navigate(['/login']);
      return;
    }

    this.addingToCart = true;
    try {
      // Check for duplicate
      const exists = await this.cartService.isInCart(this.product.id);
      if (exists) {
        this.alreadyInCart = true;
        this.addingToCart = false;
        return;
      }

      await this.cartService.addToCart(this.product);
      this.addedToCart = true;
      this.alreadyInCart = true;
      this.toastMsg = 'Product added to your cart! 🛍️';
      this.showToast = true;
      setTimeout(() => { this.showToast = false; }, 3000);
      setTimeout(() => { this.addedToCart = false; }, 2000);
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add to cart. Please try again.');
    } finally {
      this.addingToCart = false;
    }
  }

  async buyNow() {
    if (!this.authService.isLoggedIn) {
      alert('Please login first to buy items');
      this.router.navigate(['/login']);
      return;
    }

    if (this.alreadyInCart) {
      this.router.navigate(['/checkout']);
      return;
    }

    this.addingToCart = true;
    try {
      await this.cartService.addToCart(this.product);
      this.router.navigate(['/checkout']);
    } catch (error) {
      console.error('Error in buy now:', error);
      alert('Failed to process. Please try again.');
    } finally {
      this.addingToCart = false;
    }
  }

  goBack() {
    this.location.back();
  }
}
