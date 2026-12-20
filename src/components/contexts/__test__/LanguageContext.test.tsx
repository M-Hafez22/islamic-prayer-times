import React from 'react';
import { render, screen, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import { LanguageProvider, LanguageContext, getInitialLanguage } from '../languageContext';

// Mock localStorage
const localStorageMock = (() => {
  let store: { [key: string]: string } = {};
  return {
    getItem(key: string) {
      return store[key] || null;
    },
    setItem(key: string, value: string) {
      store[key] = value;
    },
    clear() {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('LanguageProvider', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  it('sets the initial language from localStorage', () => {
    localStorageMock.setItem('language', 'en');

    render(
      <LanguageProvider>
        <LanguageContext.Consumer>
          {(context) => <div>{context?.language}</div>}
        </LanguageContext.Consumer>
      </LanguageProvider>
    );

    expect(screen.getByText('en')).toBeInTheDocument();
  });

  it('updates localStorage when the language state changes', () => {
    render(
      <LanguageProvider>
        <LanguageContext.Consumer>
          {(context) => context && (
            <>
              <div>{context.language}</div>
              <button onClick={() => context.setLanguage('fr')}>Change Language</button>
            </>
          )}
        </LanguageContext.Consumer>
      </LanguageProvider>
    );

    act(() => {
      screen.getByText('Change Language').click();
    });

    expect(screen.getByText('fr')).toBeInTheDocument();
    expect(localStorageMock.getItem('language')).toBe('fr');
  });

  it('provides the correct context values', () => {
    render(
      <LanguageProvider>
        <LanguageContext.Consumer>
          {(context) => context && (
            <>
              <div>{`Language: ${context.language}`}</div>
              <button onClick={() => context.setLanguage('es')}>Set Spanish</button>
            </>
          )}
        </LanguageContext.Consumer>
      </LanguageProvider>
    );

    expect(screen.getByText('Language: en')).toBeInTheDocument();

    act(() => {
      screen.getByText('Set Spanish').click();
    });

    expect(screen.getByText('Language: es')).toBeInTheDocument();
    expect(localStorageMock.getItem('language')).toBe('es');
  });
});

describe('document language', () => {
  it('sets the html lang attribute', () => {
    localStorageMock.setItem('language', 'ar');

    render(
      <LanguageProvider>
        <div />
      </LanguageProvider>
    );

    expect(document.documentElement.lang).toBe('ar');
  });
});

describe('getInitialLanguage', () => {
  const setBrowserLanguage = (language: string | undefined) =>
    Object.defineProperty(window.navigator, 'language', { value: language, configurable: true });

  beforeEach(() => {
    localStorageMock.clear();
  });

  afterEach(() => {
    setBrowserLanguage('en-US');
  });

  it('uses the saved language', () => {
    localStorageMock.setItem('language', 'ar');
    expect(getInitialLanguage()).toBe('ar');
  });

  it('ignores an invalid saved language', () => {
    localStorageMock.setItem('language', '');
    setBrowserLanguage('ar-EG');
    expect(getInitialLanguage()).toBe('ar');
  });

  it('uses Arabic for an Arabic browser', () => {
    setBrowserLanguage('ar');
    expect(getInitialLanguage()).toBe('ar');
  });

  it('uses English for other browser languages', () => {
    setBrowserLanguage('fr-FR');
    expect(getInitialLanguage()).toBe('en');
  });

  it('uses Arabic if the browser language is unknown', () => {
    setBrowserLanguage(undefined);
    expect(getInitialLanguage()).toBe('ar');
  });
});
