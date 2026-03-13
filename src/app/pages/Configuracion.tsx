import { Globe, Moon, Sun } from 'lucide-react';
import { useTranslation } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Card } from '../components/ui/card';

export function Configuracion() {
  const { language, setLanguage, t } = useTranslation();
  const { theme, setTheme } = useTheme();

  return (
    <div className="max-w-4xl space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t.settings.title}</h1>
      </div>

      {/* Language Settings */}
      <Card className="p-6 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
            <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {t.settings.language}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              {t.settings.languageDescription}
            </p>
            
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setLanguage('es')}
                className={`
                  px-6 py-3 rounded-lg font-medium transition-all
                  ${language === 'es'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }
                `}
              >
                🇪🇸 {t.settings.spanish}
              </button>
              
              <button
                onClick={() => setLanguage('en')}
                className={`
                  px-6 py-3 rounded-lg font-medium transition-all
                  ${language === 'en'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }
                `}
              >
                🇺🇸 {t.settings.english}
              </button>
              
              <button
                onClick={() => setLanguage('pt')}
                className={`
                  px-6 py-3 rounded-lg font-medium transition-all
                  ${language === 'pt'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }
                `}
              >
                🇧🇷 {t.settings.portuguese}
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Theme Settings */}
      <Card className="p-6 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
            {theme === 'dark' ? (
              <Moon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            ) : (
              <Sun className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            )}
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {t.settings.theme}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              {t.settings.themeDescription}
            </p>
            
            <div className="flex gap-3">
              <button
                onClick={() => setTheme('light')}
                className={`
                  flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all
                  ${theme === 'light'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }
                `}
              >
                <Sun className="w-5 h-5" />
                {t.settings.lightTheme}
              </button>
              
              <button
                onClick={() => setTheme('dark')}
                className={`
                  flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all
                  ${theme === 'dark'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }
                `}
              >
                <Moon className="w-5 h-5" />
                {t.settings.darkTheme}
              </button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
