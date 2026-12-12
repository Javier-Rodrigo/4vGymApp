import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BotonesFormulario } from './botones-formulario';

describe('BotonesFormulario', () => {
  let component: BotonesFormulario;
  let fixture: ComponentFixture<BotonesFormulario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotonesFormulario],
    }).compileComponents();

    fixture = TestBed.createComponent(BotonesFormulario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
