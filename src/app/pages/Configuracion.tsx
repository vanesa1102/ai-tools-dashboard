import { Globe, Moon, Sun } from 'lucide-react';
import { useTranslation } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Card } from '../components/ui/card';
import { IconBox } from '../components/ui/IconBox';
import { OptionButton } from '../components/ui/OptionButton';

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
          <IconBox icon={Globe} variant="blue" />
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {t.settings.language}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              {t.settings.languageDescription}
            </p>
            
            <div className="flex flex-wrap gap-3">
              <OptionButton
                isSelected={language === 'es'}
                onClick={() => setLanguage('es')}
                variant="blue"
              >
                🇪🇸 {t.settings.spanish}
              </OptionButton>
              
              <OptionButton
                isSelected={language === 'en'}
                onClick={() => setLanguage('en')}
                variant="blue"
              >
                🇺🇸 {t.settings.english}
              </OptionButton>
              
              <OptionButton
                isSelected={language === 'pt'}
                onClick={() => setLanguage('pt')}
                variant="blue"
              >
                🇧🇷 {t.settings.portuguese}
              </OptionButton>
            </div>
          </div>
        </div>
      </Card>

      {/* Theme Settings */}
      <Card className="p-6 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <div className="flex items-start gap-4">
          <IconBox icon={theme === 'dark' ? Moon : Sun} variant="purple" />
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {t.settings.theme}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              {t.settings.themeDescription}
            </p>
            
            <div className="flex gap-3">
              <OptionButton
                isSelected={theme === 'light'}
                onClick={() => setTheme('light')}
                variant="purple"
              >
                <Sun className="w-5 h-5" />
                {t.settings.lightTheme}
              </OptionButton>
              
              <OptionButton
                isSelected={theme === 'dark'}
                onClick={() => setTheme('dark')}
                variant="purple"
              >
                <Moon className="w-5 h-5" />
                {t.settings.darkTheme}
              </OptionButton>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
