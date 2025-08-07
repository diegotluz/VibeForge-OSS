import { Plus } from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle: string;
  onNewIdea: () => void;
}

export function Header({ title, subtitle, onNewIdea }: HeaderProps) {
  return (
    <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white" data-testid="text-page-title">
            {title}
          </h1>
          <p className="text-sm text-slate-400" data-testid="text-page-subtitle">
            {subtitle}
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Model Selector */}
          <div className="relative">
            <select 
              className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              data-testid="select-model"
            >
              <option>GPT-4 Turbo</option>
              <option>Mistral 7B (OSS)</option>
              <option>Phi-3 Medium (OSS)</option>
              <option>Claude 3.5</option>
            </select>
          </div>

          <button 
            className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg px-4 py-2 text-sm font-medium transition-colors flex items-center space-x-2"
            onClick={onNewIdea}
            data-testid="button-add-idea"
          >
            <Plus size={16} />
            <span>Add Idea</span>
          </button>
        </div>
      </div>
    </header>
  );
}
