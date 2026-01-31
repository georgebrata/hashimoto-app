import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FileText, 
  Heart, 
  BarChart3, 
  MessageCircle,
  Menu,
  X
} from 'lucide-react';
import { NavigationItem } from '../../types';
import { useLocalization } from '../../localization/LocalizationContext';
import { LanguageSelector } from '../ui/LanguageSelector';

interface NavigationProps {
  isOpen: boolean;
  onToggle: () => void;
}

const iconMap = {
  FileText,
  Heart,
  BarChart3,
  MessageCircle
};

export const Navigation: React.FC<NavigationProps> = ({ isOpen, onToggle }) => {
  const { t } = useLocalization();
  
  const navigationItems: NavigationItem[] = [
    {
      id: 'disease-info',
      title: t.nav.diseaseInfo,
      icon: 'FileText',
      path: '/disease-info'
    },
    {
      id: 'daily-tips',
      title: t.nav.dailyTips,
      icon: 'Heart',
      path: '/daily-tips'
    },
    {
      id: 'tracking',
      title: t.nav.tracking,
      icon: 'BarChart3',
      path: '/tracking'
    },
    {
      id: 'social',
      title: t.nav.community,
      icon: 'MessageCircle',
      path: '/social'
    }
  ];
  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={onToggle}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md"
        aria-label="Toggle navigation menu"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onToggle}
        />
      )}

      {/* Navigation sidebar */}
      <nav className={`
        fixed top-0 left-0 h-full w-80 bg-white shadow-lg z-40
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:static md:h-auto md:w-full md:shadow-none
        md:bg-transparent
      `}>
        <div className="h-full flex flex-col p-6 md:p-0">
          {/* Logo/Title */}
          <div className="mb-1 md:mb-6">
            <div className="flex items-center">
              {/* H Logo SVG */}
              <svg 
                width="48" 
                height="48" 
                viewBox="0 0 48 48" 
                className="mr-3 pl-3"
                aria-label="Hashimoto logo"
              >
                <defs>
                  <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#22c55e" />
                  </linearGradient>
                </defs>
                <rect 
                  x="4" 
                  y="4" 
                  width="40" 
                  height="40" 
                  rx="8" 
                  fill="url(#logoGradient)"
                />
                <text 
                  x="24" 
                  y="30" 
                  textAnchor="middle" 
                  fill="white" 
                  fontSize="22" 
                  fontWeight="bold" 
                  fontFamily="Inter, system-ui, sans-serif"
                >
                  H
                </text>
              </svg>
              
              <h1 className="text-sm font-bold text-gray-900 md:text-sm">
                O viață mai bună cu Hashimoto
              </h1>
            </div>
            
          </div>

          {/* Navigation items */}
          <div className="flex-1">
            <ul className="space-y-2" style={{ height: 'calc(100vh - 130px)' }}>
            {navigationItems.map((item) => {
              const IconComponent = iconMap[item.icon as keyof typeof iconMap];
              
              return (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    onClick={() => onToggle()}
                    className={({ isActive }) => `
                      flex items-center px-4 py-3 rounded-lg transition-colors duration-200
                      ${isActive 
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                        : 'text-gray-700 hover:bg-gray-50'
                      }
                    `}
                  >
                    <IconComponent className="h-5 w-5 mr-3" />
                    <span className="font-medium">{item.title}</span>
                  </NavLink>
                </li>
              );
            })}
            </ul>
          </div>

          {/* Language Selector - Bottom aligned */}
          <div className="mt-auto pt-2 pl-3 border-t border-gray-200">
            <LanguageSelector />
          </div>
        </div>
      </nav>
    </>
  );
};