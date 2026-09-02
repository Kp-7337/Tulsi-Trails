import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { provideAuth, getAuth } from '@angular/fire/auth';

import { routes } from './app.routes';

const firebaseConfig = {
  apiKey: "AIzaSyBnZ4qX9icqOf8um3lPliooVXZKFCuLPU0",
  authDomain: "angulardemo-d6177.firebaseapp.com",
  projectId: "angulardemo-d6177",
  storageBucket: "angulardemo-d6177.firebasestorage.app",
  messagingSenderId: "800811302045",
  appId: "1:800811302045:web:2dd2c3a58f08808913a874",
  measurementId: "G-GEBB54EJDR"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideFirestore(() => getFirestore()),
    provideAuth(() => getAuth()),
  ],
};
