
import React from 'react';
import { 
  Utensils, 
  Car, 
  BookOpen, 
  Home, 
  Smartphone, 
  Banknote, 
  MoreHorizontal 
} from 'lucide-react';
import { Category } from './types';

export const CATEGORY_ICONS: Record<Category, React.ReactNode> = {
  [Category.FOOD]: <Utensils className="w-5 h-5" />,
  [Category.TRANSPORT]: <Car className="w-5 h-5" />,
  [Category.EDUCATION]: <BookOpen className="w-5 h-5" />,
  [Category.RENT]: <Home className="w-5 h-5" />,
  [Category.MOBILE]: <Smartphone className="w-5 h-5" />,
  [Category.SALARY]: <Banknote className="w-5 h-5" />,
  [Category.OTHER]: <MoreHorizontal className="w-5 h-5" />,
};

export const CATEGORY_COLORS: Record<Category, string> = {
  [Category.FOOD]: 'bg-orange-100 text-orange-600',
  [Category.TRANSPORT]: 'bg-blue-100 text-blue-600',
  [Category.EDUCATION]: 'bg-purple-100 text-purple-600',
  [Category.RENT]: 'bg-indigo-100 text-indigo-600',
  [Category.MOBILE]: 'bg-cyan-100 text-cyan-600',
  [Category.SALARY]: 'bg-emerald-100 text-emerald-600',
  [Category.OTHER]: 'bg-slate-100 text-slate-600',
};
