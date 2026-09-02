import { Injectable } from '@angular/core';
import {
  collection,
  collectionData,
  doc,
  docData,
  Firestore,
} from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  productCollection;
  constructor(private fireStore: Firestore) {
    this.productCollection = collection(this.fireStore, 'products');
  }
  getProducts() {
    return collectionData(this.productCollection, { idField: 'id' });
  }

  getSingleProduct(id: string) {
    const prodDoc = doc(this.fireStore, `products/${id}`);
    return docData(prodDoc, { idField: 'id' });
  }
}