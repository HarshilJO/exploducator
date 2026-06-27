import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewsroomComponent } from './newsroom.component';
import { provideRouter } from '@angular/router';

describe('NewsroomComponent', () => {
  let component: NewsroomComponent;
  let fixture: ComponentFixture<NewsroomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewsroomComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(NewsroomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
