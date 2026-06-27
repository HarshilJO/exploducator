import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PartnershipsComponent } from './partnerships.component';
import { provideRouter } from '@angular/router';

describe('PartnershipsComponent', () => {
  let component: PartnershipsComponent;
  let fixture: ComponentFixture<PartnershipsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PartnershipsComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(PartnershipsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
