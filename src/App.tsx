import { useState } from 'react';
import { processBfhl } from './services/api';
import TreeDisplay from './components/TreeDisplay';
import { 
  Send, 
  AlertCircle, 
  CheckCircle2, 
  Layers, 
  XCircle, 
  Copy, 
  Info,
  Loader2,
  Database,
  Leaf
} from 'lucide-react';

function App() {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<any>(null);

  const handleSubmit = async () => {
    setIsLoading(true);
    setError(null);
    try {
      let data: string[] = [];
      try {
        const parsed = JSON.parse(input);
        if (Array.isArray(parsed)) {
          data = parsed;
        } else if (parsed.data && Array.isArray(parsed.data)) {
          data = parsed.data;
        } else {
          throw new Error('Input must be an array of strings or { "data": [...] }');
        }
      } catch (e) {
        data = input.split(/[,\n]/).map(s => s.trim()).filter(s => s.length > 0);
      }

      if (data.length === 0) {
        throw new Error('Please enter at least one node relationship');
      }

      const result = await processBfhl(data);
      setResponse(result);
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || err.message || 'Failed to process data');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-800 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-10 text-center">
          <div className="flex justify-center items-center gap-3 mb-2">
            <div className="p-3 bg-emerald-100 rounded-2xl shadow-sm">
              <Leaf className="text-emerald-600 w-8 h-8" />
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
              BFHL <span className="text-emerald-600">Hierarchy</span> Processor
            </h1>
          </div>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium">
            Analyze node relationships, detect cycles, and visualize trees with our premium emerald engine.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
                <Send size={18} className="text-emerald-600" />
                Input Data
              </h2>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='["A->B", "A->C", "B->D"]'
                className="w-full h-48 bg-slate-50 border border-slate-200 rounded-2xl p-4 text-slate-700 font-mono text-sm focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all placeholder:text-slate-400"
              />
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="w-full mt-6 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-emerald-200 transition-all transform active:scale-[0.98] flex justify-center items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Processing...
                  </>
                ) : (
                  <>
                    Process Relationships
                    <Send size={18} />
                  </>
                )}
              </button>
              
              {error && (
                <div className="mt-5 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 text-red-600">
                  <AlertCircle size={20} className="shrink-0 mt-0.5" />
                  <p className="text-sm font-medium">{error}</p>
                </div>
              )}
            </div>

            {/* Helper Card */}
            <div className="bg-emerald-50/50 border border-emerald-100 rounded-3xl p-8">
              <h3 className="text-xs font-black text-emerald-800 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                <Info size={14} />
                Guidelines
              </h3>
              <ul className="space-y-3 text-sm text-emerald-900/70 font-medium">
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Use format <code className="bg-emerald-100 px-1.5 py-0.5 rounded text-emerald-700">"X-&gt;Y"</code>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Only single uppercase letters (A-Z)
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  JSON arrays or raw text supported
                </li>
              </ul>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-7 space-y-6">
            {!response ? (
              <div className="h-full min-h-[400px] bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center text-slate-400 space-y-4">
                <Database size={48} className="opacity-10" />
                <p className="font-medium">No results yet. Start by entering data on the left.</p>
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <SummaryCard 
                    title="Total Trees" 
                    value={response.summary.total_trees} 
                    icon={<CheckCircle2 className="text-emerald-600" />}
                    bgColor="bg-emerald-50"
                    textColor="text-emerald-700"
                  />
                  <SummaryCard 
                    title="Total Cycles" 
                    value={response.summary.total_cycles} 
                    icon={<XCircle className="text-orange-600" />}
                    bgColor="bg-orange-50"
                    textColor="text-orange-700"
                  />
                  <SummaryCard 
                    title="Deepest Root" 
                    value={response.summary.largest_tree_root || 'N/A'} 
                    icon={<Layers className="text-blue-600" />}
                    bgColor="bg-blue-50"
                    textColor="text-blue-700"
                  />
                </div>

                {/* Main Trees Card */}
                <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm">
                  <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Layers size={22} className="text-emerald-600" />
                    Hierarchies
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {response.hierarchies.map((h: any, idx: number) => (
                      <div key={idx} className={`p-6 rounded-[1.5rem] border ${h.has_cycle ? 'border-orange-100 bg-orange-50/30' : 'border-slate-100 bg-slate-50/50'}`}>
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                            Root Node
                          </span>
                          {h.depth && (
                            <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 font-bold">
                              Depth: {h.depth}
                            </span>
                          )}
                          {h.has_cycle && (
                            <span className="text-[10px] px-2.5 py-1 rounded-full bg-orange-100 text-orange-700 font-bold uppercase">
                              Cycle
                            </span>
                          )}
                        </div>
                        <div className="text-3xl font-black text-slate-900 mb-5">{h.root}</div>
                        <div className="overflow-x-auto max-h-64 custom-scrollbar">
                          {h.has_cycle ? (
                            <div className="text-sm text-orange-600 font-medium flex items-center gap-2 bg-orange-100/50 p-3 rounded-xl">
                              <AlertCircle size={14} />
                              Recursive cycle detected
                            </div>
                          ) : (
                            <TreeDisplay data={h.tree} isRoot />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Meta Lists */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ListCard 
                    title="Invalid Entries" 
                    items={response.invalid_entries} 
                    icon={<AlertCircle size={18} className="text-red-500" />}
                    emptyText="Clean dataset"
                  />
                  <ListCard 
                    title="Duplicate Edges" 
                    items={response.duplicate_edges} 
                    icon={<Copy size={18} className="text-slate-400" />}
                    emptyText="No duplicates"
                  />
                </div>

                {/* Footer */}
                <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex items-center gap-6">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">User ID</span>
                      <span className="text-sm font-bold text-slate-700">{response.user_id}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Roll No</span>
                      <span className="text-sm font-bold text-slate-700">{response.college_roll_number}</span>
                    </div>
                  </div>
                  <div className="text-sm font-medium text-slate-500 px-4 py-2 bg-slate-100 rounded-full italic">
                    {response.email_id}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ title, value, icon, bgColor, textColor }: any) {
  return (
    <div className={`p-6 rounded-3xl ${bgColor} flex flex-col gap-3 shadow-sm border border-transparent hover:border-emerald-200/50 transition-all`}>
      <div className="flex justify-between items-center">
        <span className={`text-[10px] font-black uppercase tracking-widest ${textColor} opacity-60`}>{title}</span>
        {icon}
      </div>
      <div className={`text-3xl font-black ${textColor} tracking-tight`}>{value}</div>
    </div>
  );
}

function ListCard({ title, items, icon, emptyText }: any) {
  return (
    <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm">
      <h3 className="text-sm font-bold text-slate-900 mb-5 flex items-center gap-2">
        {icon}
        {title}
      </h3>
      <div className="max-h-40 overflow-y-auto space-y-2.5 custom-scrollbar pr-2">
        {items.length > 0 ? (
          items.map((item: string, i: number) => (
            <div key={i} className="text-xs font-bold font-mono px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-slate-600">
              {item}
            </div>
          ))
        ) : (
          <p className="text-xs text-slate-400 font-medium italic py-2">{emptyText}</p>
        )}
      </div>
    </div>
  );
}

export default App;
