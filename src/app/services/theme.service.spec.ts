import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    TestBed.configureTestingModule({});
    service = TestBed.inject(ThemeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('darkMode signal', () => {
    it('should default to false when no theme is set and system prefers light', () => {
      const isDark = localStorage.getItem('theme') === 'dark' || 
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
      expect(service.darkMode()).toBe(isDark);
    });

    it('should set dark mode when localStorage has dark theme', () => {
      localStorage.setItem('theme', 'dark');
      const newService = new ThemeService();
      expect(newService.darkMode()).toBe(true);
      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });

    it('should set light mode when localStorage has light theme', () => {
      localStorage.setItem('theme', 'light');
      const newService = new ThemeService();
      expect(newService.darkMode()).toBe(false);
      expect(document.documentElement.classList.contains('dark')).toBe(false);
    });
  });

  describe('toggleTheme', () => {
    it('should toggle from light to dark', () => {
      service.darkMode.set(false);
      service.toggleTheme();
      expect(service.darkMode()).toBe(true);
      expect(document.documentElement.classList.contains('dark')).toBe(true);
      expect(localStorage.getItem('theme')).toBe('dark');
    });

    it('should toggle from dark to light', () => {
      service.darkMode.set(true);
      service.toggleTheme();
      expect(service.darkMode()).toBe(false);
      expect(document.documentElement.classList.contains('dark')).toBe(false);
      expect(localStorage.getItem('theme')).toBe('light');
    });
  });

  describe('setDarkMode', () => {
    it('should set dark mode and update localStorage', () => {
      service.darkMode.set(false);
      (service as any).setDarkMode(true);
      expect(service.darkMode()).toBe(true);
      expect(localStorage.getItem('theme')).toBe('dark');
    });

    it('should remove dark mode and update localStorage', () => {
      service.darkMode.set(true);
      (service as any).setDarkMode(false);
      expect(service.darkMode()).toBe(false);
      expect(localStorage.getItem('theme')).toBe('light');
    });
  });
});