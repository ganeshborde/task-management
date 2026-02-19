import { Component } from '@angular/core';
import { Observable, from, of, fromEvent, filter, map, tap, switchMap, mergeMap, first, last, skip, skipWhile, skipLast, delay, throwError, interval, timer } from 'rxjs';
import { SHARED_IMPORTS } from '../../../shared/shared-imports';

@Component({
  selector: 'app-user-setting',
  imports: [SHARED_IMPORTS],
  templateUrl: './user-setting.html',
  styleUrl: './user-setting.css',
})
export class UserSetting {

  getUsers() {
    return of([
      { id: 1, name: 'Ganesh' },
      { id: 2, name: 'Amit' }
    ]);
  };
  ngOnInit(): void {

    throwError(() => new Error('Something went wrong'))
      .subscribe({
        next: v => console.log(v),
        error: err => console.log('---------->',err.message)
      });
    this.getUsers().subscribe(users => {
      console.log(users);
    });

    timer(2000).subscribe(() => {
      console.log('Executed after 2 seconds');
    });


    // interval(1000).subscribe(count => console.log('Interval count:', count));
    const numberObservable = new Observable<number>(observer => {
      observer.next(1);
      observer.next(2);
      observer.complete();
    });


    const obs$ = new Observable(observer => {
      observer.next('Hello');
      observer.next('World');
      // observer.complete();
    });
    obs$.subscribe(value => console.log(value));


    const stringObservable = from('Angular');
    stringObservable.subscribe(value => console.log(value));

    const arrayObservable = of([1, 2, 3, 4, 5, 6]);
    arrayObservable.subscribe(value => console.log(value));

    const setObservable = from(new Set([1, 2, 3]));
    setObservable.subscribe(value => console.log(value));

    const taskMap = new Map<string, number | string>([
      ['id', 1],
      ['title', 'Angular']
    ]);

    from(taskMap).subscribe(([key, value]) => {
      console.log(key, value);
    });

    fromEvent(window, 'resize').subscribe(() => {
      console.log('Window resized');
    });

    // pipe operator example
    of(1, 2, 3, 4, 5, 6, 7, 8, 9)
      .pipe(
        filter(n => n % 2 === 0),
        map(n => n * 10)
      )
      .subscribe(result => console.log(result));

    // map operator example
    of(1, 2, 3)
      .pipe(map(n => n * 10))
      .subscribe(result => console.log(result));

    // filter operator example
    of(1, 2, 3, 4, 5, 6, 7, 8, 9)
      .pipe(filter(n => n % 2 === 0))
      .subscribe(result => console.log('Filtered value:', result));

    const tasks = [
      { title: 'Task 1', completed: true },
      { title: 'Task 2', completed: false },
      { title: 'Task 3', completed: true }
    ];

    from(tasks)
      .pipe(filter(task => !task.completed))
      .subscribe(task => console.log('Not completed:', task));

    // tap operator example
    of(1, 2, 3)
      .pipe(
        tap(n => console.log('Before map:', n)),
        map(n => n * 10),
        tap(n => console.log('After map:', n))
      )
      .subscribe(finalValue => console.log('Final value:', finalValue));

    // switchMap operators
    of(1, 2, 3)
      .pipe(
        switchMap(n => of(n * 10))
      )
      .subscribe(console.log);
    //MergeMap operaor
    of(1, 2, 3)
      .pipe(
        mergeMap(n => of(n * 10))
      )
      .subscribe(console.log);

    //       Operator	Behavior
    // switchMap	Cancels previous
    // mergeMap	Runs all/parellel
    // concatMap	Queues/sequential
    // exhaustMap	Ignores new

    //last
    of(1, 2, 3, 4)
      .pipe(first(n => n % 2 === 0))
      .subscribe(console.log);
    //last
    of(1, 2, 3, 4)
      .pipe(last(n => n % 2 === 0))
      .subscribe(console.log);
    //skip
    of(1, 2, 3, 4, 5).pipe(
      skip(2)
    ).subscribe(console.log);
    //skipwhile
    of(1, 2, 3, 4, 5)
      .pipe(skipWhile(n => n < 3))
      .subscribe(console.log);

    //skip last
    of(1, 2, 3, 4, 5)
      .pipe(skipLast(2))
      .subscribe(console.log);
    // delay 
    of('A', 'B', 'C')
      .pipe(delay(2000))
      .subscribe(console.log);

    const source$: Observable<any> = true
      ? of('Success')
      : throwError(() => new Error('Failure'));

    source$.subscribe({
      next: (value: any) => console.log(value),
      error: (err: { message: any; }) => console.error(err.message)
    });


  }



}
