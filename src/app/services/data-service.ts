import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Include HttpClient and Observable

// Define a type for the data you expect (recommended)...

interface MyData {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  // Inject HttpClient
    constructor(private http: HttpClient) {
  
    }
  
    // Method for a GET Request
    getData(): Observable<MyData[]> {
      const apiUrl = "https://jsonplaceholder.typicode.com/users";
      return this.http.get<MyData[]>(apiUrl);
    }
}
