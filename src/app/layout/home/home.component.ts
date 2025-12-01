import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardEventComponent } from '../card-event/card-event.component';
import { EventsService } from '../../shared/data/events.service';
import { Eventy } from '../../models/eventy';
@Component({
  selector: 'app-home',
   standalone: true,
   imports: [CommonModule, CardEventComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  list: Eventy[] = [];
  topThree: Eventy[] = [];

  constructor(private service: EventsService) {}

  ngOnInit(): void {
    this.service.getAllEvents().subscribe(events => {
      this.list = events || [];
      // compute top 3 by nbrLike (descending)
      this.topThree = [...this.list]
        .sort((a, b) => (b.nbrLike || 0) - (a.nbrLike || 0))
        .slice(0, 3);
    });
  }
}
