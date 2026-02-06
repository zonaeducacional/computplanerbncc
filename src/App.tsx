import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Copy,
  Check,
  Settings,
  Trash2,
  Brain,
  Info,
  Layout,
  BookOpen
} from 'lucide-react';
import {
  BNCC_SKILLS,
  PLAN_TYPES,
  STAGES,
  YEARS_BY_STAGE,
} from './bnccData';
import type { Stage } from './bnccData';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Utility for Tailwind classes */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [stage, setStage] = useState<Stage>('Ensino Fundamental II');
  const [year, setYear] = useState<string>('6º ano');
  const [planType, setPlanType] = useState<string>('Plano de Aula');
  const [subject, setSubject] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [masterPrompt, setMasterPrompt] = useState('');
  const [copied, setCopied] = useState(false);
  const [showApiModal, setShowApiModal] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('ai_api_key') || '');

  // Filter skills based on selection
  const filteredSkills = BNCC_SKILLS.filter(s => s.etapa === stage && (s.ano === year || s.ano === '1º ao 3º ano'));

  const generatePrompt = useCallback(() => {
    const skillsText = BNCC_SKILLS
      .filter(s => selectedSkills.includes(s.id))
      .map(s => `- [${s.id}] ${s.descricao} (Eixo: ${s.eixo})`)
      .join('\n');

    const prompt = `Atue como um Professor especialista em Computação na Educação Básica. 
Seu objetivo é criar um ${planType} detalhado para o ${stage} (${year}).

TEMA DA AULA: ${subject || '[Defina o tema aqui]'}

HABILIDADES BNCC (COMPLEMENTO COMPUTAÇÃO):
${skillsText || '[Nenhuma habilidade selecionada]'}

ESTRUTURA DESEJADA:
1. Objetivos de Aprendizagem (Alinhados com as habilidades selecionadas)
2. Metodologia (Sugira atividades "plugadas" e "desplugadas")
3. Recursos necessários
4. Avaliação (Critérios claros de desempenho)
5. Cronograma/Etapas
6. Dicas de segurança e ética digital aplicadas ao tema

Responda em Português BR, com tom profissional, criativo e focado em competências práticas.`;

    setMasterPrompt(prompt);
  }, [stage, year, planType, subject, selectedSkills]);

  useEffect(() => {
    // Reset year when stage changes if current year doesn't exist in new stage
    if (!YEARS_BY_STAGE[stage].includes(year)) {
      setYear(YEARS_BY_STAGE[stage][0]);
    }
  }, [stage, year]);

  useEffect(() => {
    generatePrompt();
  }, [generatePrompt]);

  const toggleSkill = (id: string) => {
    setSelectedSkills(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(masterPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const saveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('ai_api_key', key);
    setShowApiModal(false);
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center">
      {/* Header */}
      <header className="w-full max-w-7xl flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-pink-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Brain className="text-white w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold gradient-text tracking-tight">BNCC Computação</h1>
            <p className="text-xs text-slate-400 font-medium tracking-widest uppercase">Planner Pro Max</p>
          </div>
        </div>

        <button
          onClick={() => setShowApiModal(true)}
          className="btn btn-ghost glass rounded-2xl gap-2 text-slate-300"
        >
          <Settings className="w-4 h-4" />
          <span className="hidden md:inline">Configurar IA</span>
        </button>
      </header>

      <main className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Left Column: Form */}
        <div className="lg:col-span-4 space-y-6">
          <section className="glass-morphism rounded-3xl p-6 space-y-6 overflow-hidden">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Layout className="w-5 h-5 text-blue-400" />
              Configurações
            </h2>

            <div className="space-y-6">
              {/* Etapa de Ensino - Radio Chips */}
              <div className="form-control">
                <label className="label uppercase text-[10px] font-bold text-slate-500 tracking-wider">Etapa de Ensino</label>
                <div className="flex flex-wrap gap-2">
                  {STAGES.map(s => (
                    <button
                      key={s}
                      onClick={() => setStage(s)}
                      className={cn(
                        "px-3 py-2 rounded-xl text-[11px] font-medium transition-all border",
                        stage === s
                          ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20"
                          : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Série / Ano - Radio Chips */}
              <div className="form-control">
                <label className="label uppercase text-[10px] font-bold text-slate-500 tracking-wider">Série / Ano</label>
                <div className="flex flex-wrap gap-2">
                  {YEARS_BY_STAGE[stage].map(y => (
                    <button
                      key={y}
                      onClick={() => setYear(y)}
                      className={cn(
                        "px-3 py-2 rounded-xl text-[11px] font-medium transition-all border",
                        year === y
                          ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                          : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20"
                      )}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tipo de Plano - Radio Chips (Same Row) */}
              <div className="form-control">
                <label className="label uppercase text-[10px] font-bold text-slate-500 tracking-wider">Tipo de Plano</label>
                <div className="flex gap-2">
                  {PLAN_TYPES.map(type => (
                    <button
                      key={type}
                      onClick={() => setPlanType(type)}
                      className={cn(
                        "flex-1 px-2 py-2 rounded-xl text-[10px] font-bold transition-all border uppercase tracking-tighter text-center",
                        planType === type
                          ? "bg-purple-600 border-purple-500 text-white shadow-lg shadow-purple-500/20"
                          : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20"
                      )}
                    >
                      {type.replace('Plano de ', '')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-control">
                <label className="label uppercase text-[10px] font-bold text-slate-500 tracking-wider">Tema ou Assunto</label>
                <input
                  type="text"
                  placeholder="Ex: Algoritmos na vida real"
                  className="input input-bordered bg-black/30 rounded-xl focus:border-blue-500 transition-colors"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
            </div>
          </section>

          <section className="glass-morphism rounded-3xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-pink-400" />
                Habilidades
              </h2>
              <span className="badge badge-sm badge-outline text-slate-500 border-slate-700">
                {selectedSkills.length} Selecionadas
              </span>
            </div>

            <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {filteredSkills.length > 0 ? filteredSkills.map(skill => (
                <div
                  key={skill.id}
                  onClick={() => toggleSkill(skill.id)}
                  className={cn(
                    "p-3 rounded-2xl cursor-pointer transition-all border group",
                    selectedSkills.includes(skill.id)
                      ? "bg-blue-600/20 border-blue-500/50"
                      : "bg-white/5 border-transparent hover:bg-white/10"
                  )}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase",
                      skill.eixo === 'Pensamento Computacional' ? "bg-amber-500/20 text-amber-400" :
                        skill.eixo === 'Mundo Digital' ? "bg-cyan-500/20 text-cyan-400" :
                          "bg-emerald-500/20 text-emerald-400"
                    )}>
                      {skill.id}
                    </span>
                    {selectedSkills.includes(skill.id) && <Check className="w-3 h-3 text-blue-400" />}
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-300 group-hover:text-white transition-colors">
                    {skill.descricao}
                  </p>
                </div>
              )) : (
                <div className="text-center py-8 text-slate-500 text-xs">
                  Nenhuma habilidade listada para esta série.
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right Column: Prompt Preview */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex-1 glass-morphism rounded-[2.5rem] p-8 flex flex-col min-h-[600px] relative overflow-hidden">
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-[100px] rounded-full -mr-32 -mt-32"></div>

            <div className="flex justify-between items-center mb-6 relative z-10">
              <div>
                <h3 className="text-2xl font-bold text-white">Prompt Mestre</h3>
                <p className="text-xs text-slate-400">Leve este comando para o ChatGPT, Claude ou Gemini</p>
              </div>

              <div className="flex gap-2">
                <button
                  title="Limpar seleções"
                  onClick={() => setSelectedSkills([])}
                  className="btn btn-circle btn-sm btn-ghost text-slate-500 hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={handleCopy}
                  className={cn(
                    "btn btn-primary rounded-2xl px-6 gap-2 border-none transition-all",
                    copied ? "bg-emerald-600" : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105"
                  )}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? "Copiado!" : "Copiar Prompt"}
                </button>
              </div>
            </div>

            <div className="flex-1 bg-black/40 rounded-3xl p-6 font-mono text-sm text-slate-300 leading-relaxed border border-white/5 relative group">
              {/* Overlay with focus effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 transition-all pointer-events-none rounded-3xl"></div>

              <div className="whitespace-pre-wrap relative z-10">
                {masterPrompt}
              </div>
            </div>

            <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-slate-500 text-xs">
                <Info className="w-4 h-4" />
                <span>Otimizado para LLMs de última geração.</span>
              </div>

              <button
                onClick={() => {
                  if (!apiKey) setShowApiModal(true);
                  // IA Integration logic could go here
                }}
                className="btn btn-ghost glass rounded-2xl gap-2 w-full md:w-auto"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                Gerar com IA Integrada
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* API Key Modal */}
      <AnimatePresence>
        {showApiModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowApiModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative glass-morphism rounded-[2rem] p-8 max-w-md w-full"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                  <Settings className="text-amber-500 w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xl">Configurações de IA</h4>
                  <p className="text-xs text-slate-400">Dados salvos localmente no seu computador</p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-xs text-slate-300 leading-relaxed">
                  Para gerar planos diretamente no app, insira sua chave da API (OpenAI ou Google Gemini).
                  Esta chave <span className="text-amber-400 font-bold uppercase underline">NUNCA</span> sai do seu computador.
                </p>
                <div className="form-control">
                  <label className="label uppercase text-[10px] font-bold text-slate-500 tracking-wider">Sua API Key</label>
                  <input
                    type="password"
                    placeholder="sk-..."
                    className="input input-bordered bg-black/30 rounded-xl"
                    defaultValue={apiKey}
                    onBlur={(e) => setApiKey(e.target.value)}
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button onClick={() => setShowApiModal(false)} className="btn btn-ghost flex-1 rounded-xl">Cancelar</button>
                  <button onClick={() => saveApiKey(apiKey)} className="btn btn-primary flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 border-none shadow-lg shadow-blue-500/30">Salvar Chave</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <footer className="mt-12 text-slate-500 text-[10px] uppercase tracking-[0.2em] font-medium opacity-50">
        BNCC Computação Planner • Desenvolvido para Prof. Sérgio
      </footer>

      <style dangerouslySetInnerHTML={{
        __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}} />
    </div>
  );
}
