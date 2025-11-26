'use client';

import { useState } from 'react';
import { Palette, Check } from 'lucide-react';
import BaseCard from './BaseCard';

const bannerTemplates = [
  {
    id: 'gradient-blue',
    name: 'Professional Blue',
    gradient: 'from-blue-400 via-blue-500 to-blue-600',
    pattern: 'dots',
  },
  {
    id: 'gradient-purple',
    name: 'Creative Purple',
    gradient: 'from-purple-400 via-purple-500 to-pink-500',
    pattern: 'waves',
  },
  {
    id: 'gradient-green',
    name: 'Growth Green',
    gradient: 'from-green-400 via-emerald-500 to-teal-500',
    pattern: 'grid',
  },
  {
    id: 'gradient-orange',
    name: 'Bold Orange',
    gradient: 'from-orange-400 via-red-400 to-pink-500',
    pattern: 'solid',
  },
  {
    id: 'gradient-dark',
    name: 'Modern Dark',
    gradient: 'from-gray-800 via-gray-900 to-black',
    pattern: 'dots',
  },
  {
    id: 'gradient-sunset',
    name: 'Sunset Vibes',
    gradient: 'from-yellow-400 via-orange-500 to-red-500',
    pattern: 'waves',
  },
];

export default function BannerCard() {
  const [selected, setSelected] = useState(bannerTemplates[0].id);

  const selectedTemplate = bannerTemplates.find(t => t.id === selected);

  return (
    <BaseCard title="Visual Banner Style" icon={<Palette className="w-5 h-5 text-pink-600" />} color="pink">
      <p className="text-sm text-gray-600 mb-4">
        Choose a banner style that reflects your founder brand
      </p>

      {/* Template Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {bannerTemplates.map((template) => (
          <button
            key={template.id}
            onClick={() => setSelected(template.id)}
            className={`relative rounded-xl overflow-hidden border-2 transition-all ${
              selected === template.id
                ? 'border-pink-500 shadow-lg'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className={`h-20 bg-gradient-to-r ${template.gradient} relative`}>
              {template.pattern === 'dots' && (
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }} />
              )}
              {template.pattern === 'grid' && (
                <div className="absolute inset-0" style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                  backgroundSize: '30px 30px',
                }} />
              )}
              {template.pattern === 'waves' && (
                <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z" fill="white" />
                </svg>
              )}
            </div>
            {selected === template.id && (
              <div className="absolute top-2 right-2 bg-white rounded-full p-1">
                <Check className="w-4 h-4 text-pink-600" />
              </div>
            )}
            <div className="bg-white p-2 text-xs font-medium text-gray-700 text-center">
              {template.name}
            </div>
          </button>
        ))}
      </div>

      {/* Preview */}
      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <div className="text-sm font-semibold text-gray-700 mb-2">Selected Style:</div>
        <div className={`h-24 rounded-lg bg-gradient-to-r ${selectedTemplate?.gradient} relative overflow-hidden`}>
          {selectedTemplate?.pattern === 'dots' && (
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }} />
          )}
          {selectedTemplate?.pattern === 'grid' && (
            <div className="absolute inset-0" style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
            }} />
          )}
          {selectedTemplate?.pattern === 'waves' && (
            <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z" fill="white" />
            </svg>
          )}
          <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">
            {selectedTemplate?.name}
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Save this image and upload it as your LinkedIn banner
        </p>
      </div>
    </BaseCard>
  );
}
