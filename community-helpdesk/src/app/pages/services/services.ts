import { Component, inject } from '@angular/core';
import { AsyncPipe, NgFor } from '@angular/common';
import { BehaviorSubject, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';

import { DataService, Post } from '../../services/data';
import { TruncatePipe } from '../../pipes/truncate-pipe';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [NgFor, AsyncPipe, TruncatePipe],
  templateUrl: './services.html'
})
export class ServicesComponent {
  private data = inject(DataService);

  search$ = new BehaviorSubject<string>('');

  filteredPosts$ = combineLatest([
    this.data.posts$,
    this.search$
  ]).pipe(
    map(([posts, term]: [Post[], string]) =>
      posts.filter(post =>
        post.title.toLowerCase().includes(term.toLowerCase()) ||
        post.body.toLowerCase().includes(term.toLowerCase())
      )
    )
  );

  onSearch(value: string) {
    this.search$.next(value);
  }
}
