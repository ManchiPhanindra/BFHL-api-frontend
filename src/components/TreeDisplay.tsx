import React from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';

interface TreeData {
  [key: string]: TreeData;
}

interface TreeDisplayProps {
  data: TreeData;
  label?: string;
  isRoot?: boolean;
}

const TreeDisplay: React.FC<TreeDisplayProps> = ({ data, label, isRoot = false }) => {
  const [isOpen, setIsOpen] = React.useState(true);
  const children = Object.entries(data);

  if (isRoot) {
    return (
      <div className="pl-1">
        {children.map(([childLabel, childData]) => (
          <TreeDisplay key={childLabel} label={childLabel} data={childData} />
        ))}
      </div>
    );
  }

  return (
    <div className="my-1.5">
      <div 
        className="flex items-center gap-2 cursor-pointer hover:bg-emerald-50 p-1.5 rounded-xl transition-all w-fit group"
        onClick={() => setIsOpen(!isOpen)}
      >
        {children.length > 0 ? (
          isOpen ? <ChevronDown size={14} className="text-emerald-500" /> : <ChevronRight size={14} className="text-emerald-500" />
        ) : (
          <div className="w-3.5 h-3.5 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-emerald-400 transition-colors" />
          </div>
        )}
        <span className={`text-sm tracking-tight ${children.length > 0 ? 'font-bold text-slate-800' : 'text-slate-500 font-medium'}`}>
          {label}
        </span>
      </div>
      
      {isOpen && children.length > 0 && (
        <div className="ml-5 border-l-2 border-emerald-100/50 pl-4 py-1">
          {children.map(([childLabel, childData]) => (
            <TreeDisplay key={childLabel} label={childLabel} data={childData} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeDisplay;
