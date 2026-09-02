// import { Injectable } from '@angular/core';
// import { collectionData, Firestore } from '@angular/fire/firestore';
// import {
//   addDoc,
//   collection,
//   deleteDoc,
//   doc,
//   updateDoc,
// } from 'firebase/firestore';

// @Injectable({
//   providedIn: 'root',
// })
// export class ProductService {
//   productCollection;
//   constructor(private fireStore: Firestore) {
//     this.productCollection = collection(this.fireStore, 'products');
//   }

//   addProduct(data: any) {
//     return addDoc(this.productCollection, data);
//   }

//   getProducts() {
//     return collectionData(this.productCollection, { idField: 'id' });
//   }

//   delProducts(id: string) {
//     const docRef = doc(this.fireStore, `products/${id}`);
//     return deleteDoc(docRef);
//   }

//   updateProduct(id: string, data: any) {
//     const productDoc = doc(this.fireStore, `products/${id}`);

//     return updateDoc(productDoc, data);
//   }
// }

import { Injectable } from '@angular/core';
import { collectionData, Firestore } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  updateDoc,
  orderBy,
  query,

} from 'firebase/firestore';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  productCollection;
  constructor(private fireStore: Firestore) {
    this.productCollection = collection(this.fireStore, 'products');
  }

  addProduct(data: any) {
    return addDoc(this.productCollection, data);
  }

  getProducts() {
    return collectionData(this.productCollection, { idField: 'id' });
  }

  delProducts(id: string) {
    const docRef = doc(this.fireStore, `products/${id}`);
    return deleteDoc(docRef);
  }

  updateProduct(id: string, data: any) {
    const productDoc = doc(this.fireStore, `products/${id}`);

    return updateDoc(productDoc, data);
  }

  getAllOrders(): Observable<any[]> {
    const ordersRef = collection(this.fireStore, 'orders');
    const q = query(ordersRef, orderBy('orderedAt', 'desc'));
    return collectionData(q, { idField: 'id' });
  }

  updateOrderStatus(orderId: string, status: string) {
    const orderDoc = doc(this.fireStore, `orders/${orderId}`);
    return updateDoc(orderDoc, { status });
  }

  getInquiries(): Observable<any[]> {
    const inquiriesRef = collection(this.fireStore, 'inquiries');
    const q = query(inquiriesRef, orderBy('createdAt', 'desc'));
    return collectionData(q, { idField: 'id' });
  }

  deleteInquiry(id: string) {
    const inquiryDoc = doc(this.fireStore, `inquiries/${id}`);
    return deleteDoc(inquiryDoc);
  }
}