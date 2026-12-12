import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Flechas } from './flechas';

describe('Flechas', () => {
  let component: Flechas;
  let fixture: ComponentFixture<Flechas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Flechas],
    }).compileComponents();

    fixture = TestBed.createComponent(Flechas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
