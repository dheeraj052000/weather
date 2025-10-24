import { HttpClientModule, HttpClient } from '@angular/common/http'; // Import HttpClient here
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, HttpClientModule],  // Add HttpClientModule to imports
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']  // Corrected 'styleUrl' to 'styleUrls'
})
export class AppComponent {
  title = 'my-weather-app';
  city: string = '';
  weather: any;
  url = 'http://127.0.0.1:5000/weather?city=hyderabad';

  constructor(private http: HttpClient) {}  // Ensure HttpClient is injected

  getWeather() {
    this.http.get(this.url)
      .subscribe(response => {
        this.weather = response;
      }, error => {
        console.error('Error fetching weather data', error);
      });
  }
}
