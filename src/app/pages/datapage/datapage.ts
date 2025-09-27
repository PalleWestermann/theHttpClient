import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-datapage',
  imports: [CommonModule],
  templateUrl: './datapage.html',
  styleUrl: './datapage.css'
})
export class Datapage implements OnInit {

  // The array list to store the received data.
  dataList: any[] = [];

  // Inject the service
  constructor(private dataService: DataService) {

  }

  ngOnInit(): void {
    // The Subscribe call is what actually SENDS the HTTP request
    this.dataService.getData().subscribe({
      // when successful
      next: (data) => {
        this.dataList = data;
        console.log('Data received');
      },
      // when fail
      error: (err) => {
        console.error('An error occurred...');
      },
      // when the Observable stream is finished (Optional)
      complete: () => {
        console.log('Request stream closed');
      }
    });
  }

}
