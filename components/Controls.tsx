import React from 'react';
import { QRSettings, QRErrorCorrectionLevel } from '../types';
import { Type, Settings2 } from 'lucide-react';

interface ControlsProps {
  settings: QRSettings;
  updateSettings: (newSettings: Partial<QRSettings>) => void;
}

export const Controls: React.FC<ControlsProps> = ({ settings, updateSettings }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-slate-700 p-6 rounded-2xl flex flex-col h-full">
      {/* Input Section */}
      <div className="mb-8 flex-grow">
        <label className="block text-slate-300 text-sm font-semibold mb-2">
          QR Content
        </label>
        
        <textarea
          value={settings.value}
          onChange={(e) => updateSettings({ value: e.target.value })}
          className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-lg p-3 h-32 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-all placeholder-slate-500"
          placeholder="https://example.com or plain text..."
        />
      </div>

      {/* Customization Section */}
      <div className="border-t border-slate-700 pt-6">
        <div className="flex items-center text-slate-200 font-semibold mb-4">
          <Settings2 size={18} className="mr-2" />
          Appearance & Settings
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Foreground Color</label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={settings.fgColor}
                onChange={(e) => updateSettings({ fgColor: e.target.value })}
                className="h-8 w-8 rounded cursor-pointer bg-transparent border-none"
              />
              <span className="text-xs text-slate-400 font-mono">{settings.fgColor}</span>
            </div>
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1">Background Color</label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={settings.bgColor}
                onChange={(e) => updateSettings({ bgColor: e.target.value })}
                className="h-8 w-8 rounded cursor-pointer bg-transparent border-none"
              />
               <span className="text-xs text-slate-400 font-mono">{settings.bgColor}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-slate-400 mb-1">Error Correction</label>
            <select
              value={settings.level}
              onChange={(e) => updateSettings({ level: e.target.value as QRErrorCorrectionLevel })}
              className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded px-2 py-1.5 focus:outline-none focus:border-blue-500"
            >
              <option value={QRErrorCorrectionLevel.L}>Low (7%)</option>
              <option value={QRErrorCorrectionLevel.M}>Medium (15%)</option>
              <option value={QRErrorCorrectionLevel.Q}>Quartile (25%)</option>
              <option value={QRErrorCorrectionLevel.H}>High (30%)</option>
            </select>
          </div>
          <div>
             <label className="block text-xs text-slate-400 mb-1">Size (px)</label>
             <input 
               type="range"
               min="128"
               max="512"
               step="32"
               value={settings.size}
               onChange={(e) => updateSettings({ size: parseInt(e.target.value) })}
               className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500 mt-2"
             />
          </div>
        </div>
      </div>
    </div>
  );
};