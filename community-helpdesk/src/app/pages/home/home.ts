import { Component, inject } from '@angular/core';
import { AsyncPipe, NgFor } from '@angular/common';
import { map } from 'rxjs/operators';
import { UpperCasePipe } from '@angular/common';
import { DataService } from '../../services/data';
import { Post } from '../../services/data';
import { TruncatePipe } from '../../pipes/truncate-pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgFor, AsyncPipe, UpperCasePipe, TruncatePipe],
  templateUrl: './home.html'
})
export class HomeComponent {
  private data = inject(DataService);

  latestPosts$ = this.data.posts$.pipe(
    map((posts: Post[]) => posts.slice(0, 5))
  );
}
