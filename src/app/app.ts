import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Using Signals for high-performance reactivity
  destinations = signal([
    { id: 1, name: 'Bali, Indonesia', price: 899, img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4' },
    { id: 2, name: 'Swiss Alps', price: 1250, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4' },
    { id: 3, name: 'Santorini, Greece', price: 1100, img: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff' }
  ]);
}
