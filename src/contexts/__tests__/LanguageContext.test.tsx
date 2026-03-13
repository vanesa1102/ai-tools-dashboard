import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { LanguageProvider, useLanguage, useTranslation } from '../LanguageContext';

describe('LanguageContext', () => {
  describe('useLanguage', () => {
    it('should provide default language as Spanish', () => {
      const { result } = renderHook(() => useLanguage(), {
        wrapper: LanguageProvider,
      });

      expect(result.current.language).toBe('es');
    });

    it('should change language', () => {
      const { result } = renderHook(() => useLanguage(), {
        wrapper: LanguageProvider,
      });

      act(() => {
        result.current.setLanguage('en');
      });

      expect(result.current.language).toBe('en');
    });

    it('should change to Portuguese', () => {
      const { result } = renderHook(() => useLanguage(), {
        wrapper: LanguageProvider,
      });

      act(() => {
        result.current.setLanguage('pt');
      });

      expect(result.current.language).toBe('pt');
    });
  });

  describe('useTranslation', () => {
    it('should provide Spanish translations by default', () => {
      const { result } = renderHook(() => useTranslation(), {
        wrapper: LanguageProvider,
      });

      expect(result.current.t.dashboard.title).toBe('Dashboard');
      expect(result.current.t.sidebar.summary).toBe('Resumen');
    });

    it('should provide English translations when language is changed', () => {
      const { result: languageResult } = renderHook(() => useLanguage(), {
        wrapper: LanguageProvider,
      });

      act(() => {
        languageResult.current.setLanguage('en');
      });

      const { result: translationResult } = renderHook(() => useTranslation(), {
        wrapper: LanguageProvider,
      });

      expect(translationResult.current.t.sidebar.summary).toBe('Summary');
      expect(translationResult.current.t.sidebar.tools).toBe('AI Tools');
    });

    it('should provide Portuguese translations', () => {
      const { result: languageResult } = renderHook(() => useLanguage(), {
        wrapper: LanguageProvider,
      });

      act(() => {
        languageResult.current.setLanguage('pt');
      });

      const { result: translationResult } = renderHook(() => useTranslation(), {
        wrapper: LanguageProvider,
      });

      expect(translationResult.current.t.sidebar.summary).toBe('Resumo');
      expect(translationResult.current.t.sidebar.tools).toBe('Ferramentas IA');
    });
  });
});
