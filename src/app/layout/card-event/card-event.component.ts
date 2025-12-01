import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EventsService } from '../../shared/data/events.service';
import { Eventy } from '../../models/eventy';

@Component({
  selector: 'app-card-event',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './card-event.component.html',
  styleUrl: './card-event.component.css'
})
export class CardEventComponent {
  constructor(private eventService: EventsService) {
  }
  searchValue: string;
  @Input() e:Eventy;
  @Output() notificationLike:EventEmitter<Eventy>
    = new EventEmitter();
  nbrPlaceDecr(e:Eventy){
    e.nbPlaces --
    this.eventService.updateEvent(e.id,e).subscribe()
  }
  //Marwa
  nbrLike(e:Eventy){
    e.nbrLike ++
    this.eventService.updateEvent(e.id,e).subscribe()
  }
}

