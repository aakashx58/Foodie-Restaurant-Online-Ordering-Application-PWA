import { Inject, Injectable, NgZone, OnDestroy } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

export type ThemeMode = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class ThemeService implements OnDestroy {
  private readonly STORAGE_KEY = 'ro_theme';
  private readonly LIGHT_META_COLOR = '#e64a19';
  private readonly DARK_META_COLOR = '#030712';

  private isDarkSubject = new BehaviorSubject<boolean>(false);
  readonly isDark$ = this.isDarkSubject.asObservable();

  private mediaQuery?: MediaQueryList;
  private mediaListener = (event: MediaQueryListEvent): void => {
    // Only auto-follow OS changes if the user hasn't explicitly saved a preference
    if (!this.getSavedPreference()) {
      this.ngZone.run(() => this.applyTheme(event.matches, false));
    }
  };

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private ngZone: NgZone
  ) {
    this.initTheme();
  }

  ngOnDestroy(): void {
    this.mediaQuery?.removeEventListener('change', this.mediaListener);
  }

  toggleTheme(): void {
    this.setTheme(this.isDarkSubject.value ? 'light' : 'dark');
  }

  setTheme(mode: ThemeMode): void {
    this.applyTheme(mode === 'dark', true);
  }

  private initTheme(): void {
    const saved = this.getSavedPreference();
    const win = this.document.defaultView;

    if (win?.matchMedia) {
      this.mediaQuery = win.matchMedia('(prefers-color-scheme: dark)');
      this.mediaQuery.addEventListener('change', this.mediaListener);
    }

    const isDark = saved ? saved === 'dark' : Boolean(this.mediaQuery?.matches);
    this.applyTheme(isDark, false);
  }

  private getSavedPreference(): ThemeMode | null {
    try {
      const value = localStorage.getItem(this.STORAGE_KEY);
      return value === 'dark' || value === 'light' ? value : null;
    } catch {
      return null;
    }
  }

  private applyTheme(isDark: boolean, persist: boolean): void {
    this.isDarkSubject.next(isDark);
    this.document.documentElement.classList.toggle('dark', isDark);

    const metaTheme = this.document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        isDark ? this.DARK_META_COLOR : this.LIGHT_META_COLOR
      );
    }

    if (persist) {
      try {
        localStorage.setItem(this.STORAGE_KEY, isDark ? 'dark' : 'light');
      } catch {
        // Ignore storage quota/privacy-mode errors
      }
    }
  }
}
