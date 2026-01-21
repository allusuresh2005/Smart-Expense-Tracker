"use client";

import {
  Car,
  Film,
  HeartPulse,
  Home,
  Receipt,
  ShoppingCart,
  Utensils,
  HelpCircle,
} from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import React from 'react';

const iconMap: Record<string, React.FC<LucideProps>> = {
  Utensils,
  Car,
  ShoppingCart,
  Receipt,
  Film,
  HeartPulse,
  Home,
};

interface CategoryIconProps extends LucideProps {
  name: string;
}

export function CategoryIcon({ name, ...props }: CategoryIconProps) {
  const IconComponent = iconMap[name] || HelpCircle;
  return <IconComponent {...props} />;
}
