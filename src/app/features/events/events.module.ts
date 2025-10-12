import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EventsRoutingModule } from './events-routing.module';
import { EventsComponent } from './events.component';
import { ListEventComponent } from '../list-event/list-event.component';
import { DetailsEventsComponent } from './details-events/details-events.component';


@NgModule({
  declarations: [
    EventsComponent,
    ListEventComponent,
    DetailsEventsComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    EventsRoutingModule
  ]
})
export class EventsModule { }
