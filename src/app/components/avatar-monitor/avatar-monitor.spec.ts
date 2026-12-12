import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AvatarMonitor } from './avatar-monitor';

describe('AvatarMonitor', () => {
  let component: AvatarMonitor;
  let fixture: ComponentFixture<AvatarMonitor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvatarMonitor],
    }).compileComponents();

    fixture = TestBed.createComponent(AvatarMonitor);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('monitor', { id: 1, name: 'Prueba', email: '', phone: '', photo: '' });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
