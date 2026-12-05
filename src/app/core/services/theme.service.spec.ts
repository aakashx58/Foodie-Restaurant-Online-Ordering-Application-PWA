import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    localStorage.removeItem('ro_theme');
    document.documentElement.classList.remove('dark');
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
  });

  afterEach(() => {
    localStorage.removeItem('ro_theme');
    document.documentElement.classList.remove('dark');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should toggle theme, update html.dark class, and persist to localStorage', () => {
    service.setTheme('light');
    expect(document.documentElement.classList.contains('dark')).toBeFalse();
    expect(localStorage.getItem('ro_theme')).toBe('light');

    service.toggleTheme();
    expect(document.documentElement.classList.contains('dark')).toBeTrue();
    expect(localStorage.getItem('ro_theme')).toBe('dark');
  });
});
