import {Component, OnInit} from '@angular/core';
import {Eventy} from '../../../models/eventy';
import {EventsService} from '../../../shared/data/events.service';


@Component({
  selector: 'app-list-event',
  templateUrl: './list-event.component.html',
  styleUrl: './list-event.component.css',
  
})
export class ListEventComponent implements OnInit {
    //attributes =>  var , values
  title:string;
  //title="hello" => we can do this :/ but its not a best practice
  listEvents:Eventy[];
  topThree: Eventy[] = [];
  searchValue:string;
  constructor(private eventService:EventsService) {
  }
  //methods => action
  ngOnInit() {
    this.eventService.getAllEvents().subscribe(
      (data:Eventy[]) => {
        this.listEvents = data;
        // compute top 3 by nbrLike
        this.topThree = [...data]
          .sort((a,b) => (b.nbrLike || 0) - (a.nbrLike || 0))
          .slice(0,3);
      }
    )
  }
  //method to buy ticket => click on the button buy ticket
  //Haider

  search(){}

}
