import { Component, OnInit } from '@angular/core';
import { Event } from '../../models/event';
import { EventsService } from '../../shared/data/events.service';

@Component({
  selector: 'app-list-event',
  templateUrl: './list-event.component.html',
  styleUrls: ['./list-event.component.css']
})
export class ListEventComponent implements OnInit {  
  events: Event[] = [];
  today: Date = new Date(); 
  searchTerm: string = '';

  constructor(private data: EventsService) { }

  ngOnInit(): void {
    
    this.events = [
      {
        id: 1,
        title: 'Angular Summit',
        description: 'Conference sur Angular et l\'ecosysteme front-end. Decouvrez les dernieres fonctionnalites et bonnes pratiques.',
        date: new Date('2025-11-10'),  
        location: 'Tunis',
        price: 50,
        organizerId: 101,
        imageUrl: 'https://m.media-amazon.com/images/I/71vC4ryHjOL._UF1000,1000_QL80_.jpg',
        nbPlaces: 25,
        nbrLike: 0
      },
      {
        id: 2,
        title: 'Web Dev Days',
        description: 'Journee dediee aux frameworks web modernes. React, Vue, Angular et plus encore.',
        date: new Date('2025-01-05'), 
        location: 'Ariana',
        price: 30,
        organizerId: 102,
        imageUrl: 'https://cdn.dribbble.com/userupload/37287941/file/original-a59d13499667b765fb5aceb8b5d5bf0d.jpg',
        nbPlaces: 0,
        nbrLike: 3
      },
      {
        id: 3,
        title: 'JavaScript Conference',
        description: 'La plus grande conference JavaScript de Tunisie. Experts internationaux et networking.',
        date: new Date('2025-03-15'), 
        location: 'Sfax',
        price: 75,
        organizerId: 103,
        imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500',
        nbPlaces: 50,
        nbrLike: 12
      },
      {
        id: 4,
        title: 'UI/UX Design Workshop',
        description: 'Apprenez les principes du design moderne et creez des interfaces exceptionnelles.',
        date: new Date('2025-02-20'), 
        location: 'Monastir',
        price: 40,
        organizerId: 104,
        imageUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=500',
        nbPlaces: 20,
        nbrLike: 8
      },
      {
        id: 5,
        title: 'React Advanced Workshop',
        description: 'Maîtrisez les concepts avancés de React: Hooks, Context, Performance et Testing.',
        date: new Date('2025-04-10'), 
        location: 'Tunis',
        price: 60,
        organizerId: 105,
        imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500',
        nbPlaces: 30,
        nbrLike: 15
      },
      {
        id: 6,
        title: 'DevOps & Cloud Computing',
        description: 'Découvrez Docker, Kubernetes et les services cloud AWS et Azure.',
        date: new Date('2025-05-15'), 
        location: 'Sousse',
        price: 80,
        organizerId: 106,
        imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500',
        nbPlaces: 40,
        nbrLike: 22
      }
    ];
  }

  get filteredEvents(): Event[] {
    const q = this.searchTerm.trim().toLowerCase();
    return !q ? this.events : this.events.filter(e =>
      e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q)
    );
  }

  isExpired(e: Event): boolean {
    return e.date < this.today;
  }

  like(e: Event): void {
    if (this.isExpired(e)) return;
    
    // Find the original event in the events array and update it
    const originalEvent = this.events.find(event => event.id === e.id);
    if (originalEvent) {
      originalEvent.nbrLike++;
    }
  }
}