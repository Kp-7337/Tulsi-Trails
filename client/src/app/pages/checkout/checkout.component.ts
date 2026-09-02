import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { NgForOf, NgIf } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-checkout',
    imports: [NgForOf, NgIf, RouterLink, FormsModule],
    templateUrl: './checkout.component.html',
    styleUrl: './checkout.component.css'
})
export class CheckoutComponent implements OnInit {
    cartItems: any[] = [];
    totalPrice = 0;

    // Shipping form
    fullName = '';
    address = '';
    city = '';
    zipCode = '';
    phone = '';

    // Payment modal
    showPaymentModal = false;
    showSuccessModal = false;
    selectedPayment = 'card';
    processing = false;

    // Dummy card
    cardNumber = '';
    cardExpiry = '';
    cardCvv = '';
    upiId = '';

    constructor(private cartService: CartService, private router: Router) { }

    ngOnInit() {
        this.cartService.getCartItems().subscribe((items: any[]) => {
            this.cartItems = items;
            this.totalPrice = items.reduce((sum, item) => sum + Number(item.price), 0);
        });
    }

    formatPhone() {
        this.phone = this.phone.replace(/[^0-9]/g, '').slice(0, 10);
    }

    formatZip() {
        this.zipCode = this.zipCode.replace(/[^0-9]/g, '').slice(0, 6);
    }

    formatCardNumber() {
        let v = this.cardNumber.replace(/\s+/g, '').replace(/[^0-9]/g, '');
        let matches = v.match(/\d{4,16}/g);
        let match = matches && matches[0] || '';
        let parts = [];
        for (let i = 0, len = v.length; i < len; i += 4) {
            parts.push(v.substring(i, i + 4));
        }
        if (parts.length) {
            this.cardNumber = parts.join(' ').slice(0, 19);
        } else {
            this.cardNumber = v;
        }
    }

    formatExpiry() {
        let v = this.cardExpiry.replace(/[^0-9]/g, '');
        if (v.length >= 2) {
            this.cardExpiry = v.substring(0, 2) + '/' + v.substring(2, 4);
        } else {
            this.cardExpiry = v;
        }
    }

    formatCvv() {
        this.cardCvv = this.cardCvv.replace(/[^0-9]/g, '').slice(0, 3);
    }

    allowNumbersOnly(event: KeyboardEvent): boolean {
        const charCode = event.which ? event.which : event.keyCode;
        // Allow numeric keys only (48-57)
        if (charCode > 31 && (charCode < 48 || charCode > 57)) {
            event.preventDefault();
            return false;
        }
        return true;
    }

    openPaymentModal() {

        if (!this.fullName || !this.address || !this.city || !this.zipCode || !this.phone) {
            alert('Please fill in all shipping details');
            return;
        }

        if (!/^[0-9]{10}$/.test(this.phone)) {
            alert('Please enter valid 10 digit mobile number');
            return;
        }

        if (!/^[0-9]{6}$/.test(this.zipCode)) {
            alert('Please enter valid 6 digit PIN code');
            return;
        }

        this.showPaymentModal = true;
    }
    closePaymentModal() {
        this.showPaymentModal = false;
    }

    async processPayment() {

        // Payment Method Specific Validation
        if (this.selectedPayment === 'card') {
            if (!/^\d{16,19}$/.test(this.cardNumber.replace(/\s+/g, ''))) {
                alert('Please enter a valid 16-digit card number');
                return;
            }
            if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(this.cardExpiry)) {
                alert('Please enter expiry in MM/YY format');
                return;
            }
            if (!/^\d{3}$/.test(this.cardCvv)) {
                alert('Please enter a valid 3-digit CVV');
                return;
            }
        } else if (this.selectedPayment === 'upi') {
            if (!this.upiId || !this.upiId.includes('@')) {
                alert('Please enter a valid UPI ID (e.g. name@upi)');
                return;
            }
        }

        this.processing = true;

        await new Promise(resolve => setTimeout(resolve, 2000));

        await this.cartService.placeOrder(this.cartItems, {
            fullName: this.fullName,
            address: this.address,
            city: this.city,
            zipCode: this.zipCode,
            phone: this.phone
        });

        this.processing = false;
        this.showPaymentModal = false;
        this.showSuccessModal = true;
    }

    goHome() {
        this.router.navigate(['/']);
    }
    increaseQty(item: any) {
        item.quantity = (item.quantity || 1) + 1;
        this.updateTotal();
    }

    decreaseQty(item: any) {
        if ((item.quantity || 1) > 1) {
            item.quantity--;
            this.updateTotal();
        }
    }

    updateTotal() {
        this.totalPrice = this.cartItems.reduce((sum, item) => {
            return sum + Number(item.price) * (item.quantity || 1);
        }, 0);
    }
}
