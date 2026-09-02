import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { Auth } from '@angular/fire/auth';
import { authState } from '@angular/fire/auth';
import { filter, take } from 'rxjs/operators';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-orders',
  imports: [CommonModule, RouterLink],
  standalone: true,
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit {
  loading = true;
  processingOrders: any[] = [];
  pastOrders: any[] = [];
  showToast = false;
  toastMsg = '';

  constructor(private cartService: CartService) { }

  ngOnInit() {
    this.cartService.getUserOrders().subscribe({
      next: (data) => {
        console.log('Orders received in component:', data);

        const sortedData = [...data].map(o => {
          let parsedDate = new Date();
          if (o.orderedAt) {
            try {
              parsedDate = o.orderedAt.toDate?.() || new Date(o.orderedAt);
              if (isNaN(parsedDate.getTime())) parsedDate = new Date();
            } catch (e) {
              parsedDate = new Date();
            }
          }
          return { ...o, displayDate: parsedDate };
        }).sort((a, b) => b.displayDate.getTime() - a.displayDate.getTime());

        const activeStatuses = ['Processing', 'Ordered', 'Accepted', 'Packed', 'Shipped'];
        this.processingOrders = sortedData.filter(o => activeStatuses.includes(o.status));
        this.pastOrders = sortedData.filter(o => !activeStatuses.includes(o.status));
        this.loading = false;
      },
      error: (err) => {
        console.error('Error in OrdersComponent:', err);
        this.loading = false;
      }
    });
  }

  // BUY AGAIN
  buyAgain(order: any) {
    this.cartService.addToCart(order).then(() => {
      this.toastMsg = 'Added to cart again! 🛍️';
      this.showToast = true;
      setTimeout(() => { this.showToast = false; }, 3000);
    });
  }

  // CANCEL ORDER
  cancelOrder(orderId: string) {
    this.cartService.updateOrderStatus(orderId, 'Cancelled');
  }

}