import React from 'react';
import { LucideIcon } from 'lucide-react';

interface AboutCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

export function AboutCard({ icon: Icon, title, description, color }: AboutCardProps) {
  return (
    <div className="relative group">
      {/* Gradient Background */}
      <div
        className={`absolute inset-0 ${color} rounded-xl blur-xl opacity-20 group-hover:opacity-60 transition-opacity duration-300 pointer-events-none`}
      />
      <div className="relative glass-card bg-white dark:bg-gray-900 p-6 border border-gray-200 dark:border-gray-700 rounded-xl shadow-glass hover:shadow-glass-hover dark:shadow-md dark:hover:shadow-lg transition-transform duration-300 transform hover:-translate-y-1">
        <div className="flex items-center mb-4 space-x-4">
          {/* Icon Container */}
          <div className={`p-3 ${color} rounded-lg`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-semibold text-ink dark:text-gray-100">{title}</h3>
        </div>
        <p className="text-ink-soft dark:text-gray-300">{description}</p>
      </div>
    </div>
  );
}
