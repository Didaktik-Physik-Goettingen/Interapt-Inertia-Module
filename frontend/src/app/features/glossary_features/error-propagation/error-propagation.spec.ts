import { TestBed } from '@angular/core/testing';

import { ErrorPropagation } from './error-propagation';

describe('ErrorPropagation', () => {
  it('links to the unit in a new tab', () => {
    const fixture = TestBed.createComponent(ErrorPropagation);
    fixture.detectChanges();
    const link = fixture.nativeElement.querySelector('a[href]') as HTMLAnchorElement;
    expect(link.href).toBe('http://localhost:4206/');
    expect(link.target).toBe('_blank');
    expect(link.rel).toBe('noopener');
  });
});
