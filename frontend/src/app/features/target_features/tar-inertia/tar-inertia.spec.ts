import { ComponentFixture, TestBed } from '@angular/core/testing';

import { provideRouter } from '@angular/router';
import { TarInertia } from './tar-inertia';

describe('TarInertia', () => {
  let component: TarInertia;
  let fixture: ComponentFixture<TarInertia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarInertia],
      providers: [provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TarInertia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
