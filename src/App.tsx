import { motion, useMotionValue, animate, useMotionValueEvent } from 'motion/react';
import { 
  ShieldCheck, 
  Users, 
  Search, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Zap, 
  BarChart3, 
  Globe, 
  Menu, 
  X,
  Building2,
  ShoppingBag,
  Database,
  Smartphone,
  AlertCircle,
  Linkedin,
  Instagram,
  Youtube,
  Car,
  LayoutDashboard,
  UserPlus,
  UserCheck,
  Settings,
  LogOut,
  HelpCircle,
  ChevronDown,
  Bell,
  Maximize,
  Check,
  AlertTriangle,
  User,
  CreditCard,
  Scale,
  Share2,
  Eye,
  MoreVertical,
  ChevronLeft,
  Plus
} from 'lucide-react';
import { useState, useEffect, FormEvent } from 'react';

// --- Data ---

const researchSpheres = [
  {
    id: 'criminal',
    label: 'Criminal',
    icon: Scale,
    items: [
      { name: 'Antecedentes Criminais (PC)', desc: 'Consulta em bases estaduais para identificar registros criminais.' },
      { name: 'Antecedentes Criminais (PF)', desc: 'Verificação de crimes federais em todo o território nacional.' },
      { name: 'Mandados de Prisão', desc: 'Busca ativa por ordens de prisão em aberto no Banco Nacional.' },
      { name: 'Processos em TRFs', desc: 'Pesquisa em Tribunais Regionais Federais para processos em andamento.' }
    ]
  },
  {
    id: 'cadastral',
    label: 'Cadastral',
    icon: Database,
    items: [
      { name: 'E-mails relacionados', desc: 'Identificação de endereços eletrônicos vinculados ao CPF.' },
      { name: 'Telefones Relacionados', desc: 'Listagem de números de telefone fixos e móveis associados.' },
      { name: 'Endereços Relacionados', desc: 'Histórico de endereços residenciais e comerciais.' },
      { name: 'Veículos Relacionados', desc: 'Consulta de automóveis e outros veículos registrados.' },
      { name: 'Empresas Relacionadas', desc: 'Vínculos societários e participações em empresas (CNPJs).' },
      { name: 'Pessoas Relacionadas', desc: 'Vínculos familiares e contatos próximos identificados.' }
    ]
  },
  {
    id: 'judicial',
    label: 'Judicial',
    icon: FileText,
    items: [
      { name: 'Processos Criminais', desc: 'Detalhamento de ações penais em todas as instâncias.' },
      { name: 'Processos Cíveis', desc: 'Consulta de ações de natureza civil e indenizações.' },
      { name: 'Processos Administrativos', desc: 'Verificação de processos em órgãos públicos e conselhos.' }
    ]
  },
  {
    id: 'credito',
    label: 'Crédito',
    icon: CreditCard,
    items: [
      { name: 'Score de Crédito', desc: 'Pontuação que indica o perfil de pagador do consultado.' },
      { name: 'Risco de Inadimplência', desc: 'Análise estatística de risco de não pagamento.' },
      { name: 'Relação de Dívidas', desc: 'Detalhamento de débitos pendentes e valores em aberto.' },
      { name: 'Protestos Nacionais', desc: 'Busca por títulos protestados em cartórios de todo o país.' },
      { name: 'Dívidas Judiciais', desc: 'Identificação de valores devidos por decisões judiciais.' }
    ]
  },
  {
    id: 'social',
    label: 'Social',
    icon: Users,
    items: [
      { name: 'Situação do CPF', desc: 'Validação da regularidade junto à Receita Federal.' },
      { name: 'Benefícios Sociais', desc: 'Consulta de recebimento de auxílios governamentais.' },
      { name: 'Histórico Profissional', desc: 'Análise de vínculos empregatícios e renda estimada.' },
      { name: 'Índice de Turnover', desc: 'Frequência de troca de empregos nos últimos anos.' }
    ]
  },
  {
    id: 'regulatoria',
    label: 'Regulatória',
    icon: ShieldCheck,
    items: [
      { name: 'Compliance iGaming', desc: 'Aderência às normas do setor de apostas e jogos.' },
      { name: 'Pessoa Exposta (PEP)', desc: 'Identificação de cargos públicos ou vínculos políticos.' },
      { name: 'Sanções e Restrições', desc: 'Busca em listas restritivas nacionais e internacionais.' },
      { name: 'Pesquisa OFAC', desc: 'Consulta na lista de ativos estrangeiros dos EUA.' }
    ]
  },
  {
    id: 'identificacao',
    label: 'Identificação',
    icon: UserCheck,
    items: [
      { name: 'IA & OCR de Documentos', desc: 'Extração e validação automática de dados de RG/CNH.' },
      { name: 'Anti-Fraude Documental', desc: 'Análise de integridade e autenticidade do documento.' },
      { name: 'Prova de Vida', desc: 'Tecnologia para garantir que o usuário é uma pessoa real.' },
      { name: 'Facematch Biométrico', desc: 'Comparação entre a foto do documento e a selfie.' },
      { name: 'Self Onboarding', desc: 'Processo de cadastro autônomo via link criptografado.' }
    ]
  }
];

// --- Components ---

const Counter = ({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) => {
  const count = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    const controls = animate(count, value, { 
      duration: 2,
      ease: "easeOut"
    });
    return controls.stop;
  }, [value, count]);

  useMotionValueEvent(count, "change", (latest) => {
    setDisplayValue(latest.toFixed(decimals));
  });

  return <span>{displayValue}{suffix}</span>;
};

const WHATSAPP_LINK = "https://wa.me/5511961759438";
const API_DOCS_LINK = "https://api.liberadoapp.com/docs";

const HeroForm = () => {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    empresa: '',
    volume: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailError, setEmailError] = useState('');

  const formatPhone = (value: string) => {
    if (!value) return value;
    const phoneNumber = value.replace(/[^\d]/g, '');
    const phoneNumberLength = phoneNumber.length;
    if (phoneNumberLength < 3) return phoneNumber;
    if (phoneNumberLength < 7) {
      return `(${phoneNumber.slice(0, 2)}) ${phoneNumber.slice(2)}`;
    }
    if (phoneNumberLength < 11) {
      return `(${phoneNumber.slice(0, 2)}) ${phoneNumber.slice(2, 6)}-${phoneNumber.slice(6, 10)}`;
    }
    return `(${phoneNumber.slice(0, 2)}) ${phoneNumber.slice(2, 3)} ${phoneNumber.slice(3, 7)}-${phoneNumber.slice(7, 11)}`;
  };

  const validateEmail = (email: string) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!re.test(email)) return { valid: false, message: 'Por favor, insira um e-mail válido.' };
    
    // Removida restrição de e-mail corporativo para facilitar testes
    return { valid: true, message: '' };
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    console.log('HeroForm: Iniciando envio...', formData);
    
    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.valid) {
      setEmailError(emailValidation.message);
      return;
    }
    setEmailError('');
    
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/v1/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: formData.nome,
          email: formData.email,
          telefone: formData.telefone,
          empresa: formData.empresa,
          volume: formData.volume,
          source: 'Formulário Hero'
        })
      });

      console.log('HeroForm: Status da resposta:', response.status);

      if (!response.ok) {
        const errorData = await response.json();
        console.error('HeroForm: Erro na resposta:', errorData);
        const detailMsg = errorData.details ? `\nDetalhes: ${JSON.stringify(errorData.details)}` : '';
        alert(`${errorData.error}${detailMsg}`);
        return;
      }

      console.log('HeroForm: Lead enviado com sucesso!');
      alert('Obrigado pelo interesse! Em breve entraremos em contato.');
      setFormData({
        nome: '',
        telefone: '',
        email: '',
        empresa: '',
        volume: ''
      });
    } catch (err) {
      console.error('HeroForm: Erro inesperado:', err);
      alert('Ocorreu um erro ao enviar seus dados. Por favor, tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-3xl shadow-2xl border border-slate-100 relative z-10">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-brand-deep">Solicite uma demonstração</h3>
        <p className="text-slate-500 text-xs mt-1">Preencha os dados abaixo e entraremos em contato.</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1.5 ml-1">Nome</label>
          <input 
            required
            type="text" 
            placeholder="Seu nome completo"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-electric focus:ring-2 focus:ring-brand-electric/20 outline-none transition-all text-sm"
            value={formData.nome}
            onChange={(e) => setFormData({...formData, nome: e.target.value})}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1.5 ml-1">Telefone</label>
            <input 
              required
              type="tel" 
              placeholder="(00) 0 0000-0000"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-electric focus:ring-2 focus:ring-brand-electric/20 outline-none transition-all text-sm"
              value={formData.telefone}
              onChange={(e) => setFormData({...formData, telefone: formatPhone(e.target.value)})}
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1.5 ml-1">E-mail</label>
            <input 
              required
              type="email" 
              placeholder="seu@empresa.com"
              className={`w-full px-4 py-3 rounded-xl border ${emailError ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-brand-electric focus:ring-brand-electric/20'} outline-none transition-all text-sm`}
              value={formData.email}
              onChange={(e) => {
                setFormData({...formData, email: e.target.value});
                if (emailError) setEmailError('');
              }}
            />
            {emailError && <p className="text-[10px] text-red-500 mt-1 ml-1 font-medium">{emailError}</p>}
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1.5 ml-1">Empresa</label>
          <input 
            required
            type="text" 
            placeholder="Nome da sua empresa"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-electric focus:ring-2 focus:ring-brand-electric/20 outline-none transition-all text-sm"
            value={formData.empresa}
            onChange={(e) => setFormData({...formData, empresa: e.target.value})}
          />
        </div>

        <div>
          <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1.5 ml-1">Qual o volume de contratações mensais da sua empresa?</label>
          <select 
            required
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-electric focus:ring-2 focus:ring-brand-electric/20 outline-none transition-all text-sm bg-white cursor-pointer"
            value={formData.volume}
            onChange={(e) => setFormData({...formData, volume: e.target.value})}
          >
            <option value="" disabled>Selecione uma opção</option>
            <option value="até 5">até 5 contratações mensais</option>
            <option value="6-20">de 6 - 20 contratações mensais</option>
            <option value="21-40">de 21 - 40 contratações mensais</option>
            <option value="acima de 40">acima de 40 contratações mensais</option>
          </select>
        </div>

        <button 
          type="submit"
          disabled={isSubmitting}
          className={`w-full bg-brand-cta text-brand-deep py-4 rounded-xl font-bold text-base transition-all shadow-xl shadow-brand-cta/20 flex items-center justify-center gap-3 mt-2 group ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-brand-cta-hover'}`}
        >
          {isSubmitting ? 'Enviando...' : 'SOLICITAR DEMONSTRAÇÃO'} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </form>
    </div>
  );
};

const Navbar = ({ onOpenModal }: { onOpenModal: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Plataforma', href: '#plataforma' },
    { name: 'Riscos', href: '#riscos' },
    { name: 'Consultas', href: '#consultas' },
    { name: 'Etapas', href: '#etapas' },
    { name: 'Segmentos', href: '#segmentos' },
    { name: 'Planos', href: '#planos' },
  ];

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <nav className={`transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Logo />

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-bold text-brand-deep/70 hover:text-brand-electric transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={onOpenModal}
              className="hidden sm:block bg-brand-cta text-brand-deep px-6 py-3 rounded-full text-sm font-bold hover:bg-brand-cta-hover transition-all shadow-lg shadow-brand-cta/10"
            >
              Solicitar demonstração
            </button>
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-brand-deep"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 p-6 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-bold text-brand-deep hover:text-brand-electric transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenModal();
                }}
                className="bg-brand-cta text-brand-deep w-full py-4 rounded-xl font-bold text-center mt-2"
              >
                Solicitar demonstração
              </button>
            </div>
          </motion.div>
        )}
      </nav>
    </div>
  );
};

const ResearchSpheres = () => {
  const [activeTab, setActiveTab] = useState(researchSpheres[0].id);
  const activeSphere = researchSpheres.find(s => s.id === activeTab) || researchSpheres[0];

  return (
    <div className="w-full max-w-6xl mx-auto bg-white rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[500px]">
      {/* Sidebar Navigation */}
      <div className="w-full md:w-72 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-100 flex flex-row md:flex-col overflow-x-auto md:overflow-y-auto custom-scrollbar shrink-0">
        <div className="p-6 hidden md:block border-b border-slate-100 bg-white/50">
          <h4 className="text-xs font-black text-brand-deep uppercase tracking-[0.2em]">Esferas de Pesquisa</h4>
        </div>
        <div className="flex flex-row md:flex-col p-2 md:p-4 gap-1 min-w-max md:min-w-0">
          {researchSpheres.map((sphere) => (
            <button
              key={sphere.id}
              onClick={() => setActiveTab(sphere.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all text-left whitespace-nowrap md:whitespace-normal ${
                activeTab === sphere.id 
                  ? 'bg-brand-electric text-white shadow-lg shadow-brand-electric/20' 
                  : 'text-slate-500 hover:bg-slate-200/50 hover:text-brand-deep'
              }`}
            >
              <sphere.icon size={16} className={activeTab === sphere.id ? 'text-white' : 'text-slate-400'} />
              <span>{sphere.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6 md:p-10 relative overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-electric/5 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 h-full flex flex-col"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-brand-electric/10 text-brand-electric rounded-2xl flex items-center justify-center shrink-0">
              <activeSphere.icon size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-brand-deep leading-tight">Esfera {activeSphere.label}</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Consultas em tempo real</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {activeSphere.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-brand-electric/20 hover:bg-white hover:shadow-md transition-all group"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 w-5 h-5 bg-white text-brand-electric rounded-lg flex items-center justify-center shadow-sm group-hover:bg-brand-electric group-hover:text-white transition-colors shrink-0">
                    <Check size={12} />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 mb-1 leading-tight">{item.name}</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed font-medium">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-brand-deep text-white rounded-lg flex items-center justify-center">
                <ShieldCheck size={16} />
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Dados com Validade Jurídica</span>
            </div>
            <button className="text-brand-electric text-[10px] font-bold uppercase tracking-widest hover:underline">Ver exemplo de dossiê</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const PlatformPreview = () => {
  return (
    <div className="relative w-full max-w-6xl mx-auto mt-8 md:mt-16 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-[#F8F9FA] flex flex-col md:flex-row h-[600px] md:h-[800px]">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-[#0A1629] text-white flex flex-col shrink-0 md:overflow-y-auto custom-scrollbar">
        {/* User Profile Sidebar - Hidden on mobile */}
        <div className="p-6 hidden md:flex flex-col items-center text-center border-b border-white/5">
          <div className="w-20 h-20 rounded-full overflow-hidden mb-4 border-2 border-brand-electric/30">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
              alt="Usuário Liberado" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <h4 className="font-bold text-sm">João Silva</h4>
          <p className="text-[10px] text-slate-400">joao.silva@exemplo.com.br</p>
        </div>

        {/* Account Selector - Hidden on mobile */}
        <div className="px-4 py-4 hidden md:block">
          <div className="bg-brand-electric/20 border border-brand-electric/30 rounded-lg p-3 flex items-center justify-between cursor-pointer">
            <span className="text-xs font-bold text-brand-electric">Liberado Comercial</span>
            <ChevronDown size={14} className="text-brand-electric" />
          </div>
        </div>

        {/* Menu Items - Horizontal scroll on mobile */}
        <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-x-hidden p-2 md:p-2 space-x-1 md:space-x-0 md:space-y-1 custom-scrollbar shrink-0">
          {[
            { icon: LayoutDashboard, label: 'Resumo', active: true },
            { icon: Globe, label: 'Monitoramento', hasSub: true },
            { icon: Users, label: 'Pessoas' },
            { icon: Building2, label: 'Empresas' },
            { icon: Car, label: 'Veículos' },
            { icon: UserPlus, label: 'Convites' },
            { icon: UserCheck, label: 'Operadores' },
            { icon: FileText, label: 'Faturas' },
            { icon: Settings, label: 'Configurações', hasSub: true },
            { icon: LogOut, label: 'Sair' },
          ].map((item, i) => (
            <div 
              key={i} 
              className={`flex items-center justify-between px-4 py-2 md:py-3 rounded-lg cursor-pointer transition-colors whitespace-nowrap ${item.active ? 'bg-brand-electric/20 text-brand-electric' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={16} md:size={18} />
                <span className="text-[10px] md:text-xs font-medium">{item.label}</span>
              </div>
              {item.hasSub && <ChevronDown size={12} className="opacity-50 hidden md:block" />}
            </div>
          ))}
        </div>

        {/* Support - Hidden on mobile */}
        <div className="p-6 mt-auto border-t border-white/5 hidden md:block">
          <div className="flex items-center gap-3 text-slate-400 hover:text-white cursor-pointer transition-colors">
            <HelpCircle size={18} />
            <span className="text-xs font-medium uppercase tracking-wider">Suporte</span>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden bg-white">
        {/* Top Header */}
        <div className="h-14 md:h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-6 shrink-0">
          <div className="flex items-center gap-2 md:gap-4">
            <button className="p-1.5 md:p-2 hover:bg-slate-100 rounded-full transition-colors">
              <ChevronLeft size={18} md:size={20} className="text-slate-600" />
            </button>
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border border-slate-200">
                <img 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80" 
                  alt="Candidato em Análise" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="font-bold text-[10px] md:text-sm text-slate-800 uppercase tracking-tight truncate max-w-[120px] md:max-w-none">Carlos Eduardo Oliveira</h3>
            </div>
          </div>

          <div className="flex items-center gap-1 md:gap-2">
            <div className="flex items-center bg-red-500 text-white px-1.5 md:px-2 py-0.5 md:py-1 rounded-lg gap-1 cursor-pointer">
              <AlertCircle size={12} md:size={14} />
              <span className="text-[8px] md:text-[10px] font-bold">99</span>
            </div>
            {[UserPlus, Building2, Car, Maximize].map((Icon, i) => (
              <button key={i} className={`p-1.5 md:p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors ${i > 0 ? 'hidden sm:block' : ''}`}>
                <Icon size={16} md:size={18} />
              </button>
            ))}
          </div>
        </div>

        {/* Sub Navigation */}
        <div className="bg-white border-b border-slate-200 px-6 overflow-x-auto shrink-0">
          <div className="flex items-center gap-8 min-w-max">
            {[
              'Resumo', 'Identidade verificada', 'Perfil cadastral', 'Antecedentes criminais', 
              'Judicial', 'Crédito', 'Social', 'Compliance', 'Relatórios'
            ].map((item, i) => (
              <div 
                key={i} 
                className={`py-4 text-[11px] font-bold uppercase tracking-wider cursor-pointer border-b-2 transition-colors ${i === 0 ? 'border-brand-electric text-brand-electric' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="flex-1 p-4 md:p-6 overflow-y-auto bg-[#F8F9FA] custom-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
            
            {/* Left Column: Verificações */}
            <div className="lg:col-span-3 space-y-4 md:y-6">
              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100">
                <h4 className="font-bold text-slate-800 mb-4 md:mb-6 flex items-center gap-2">
                  Verificações
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-1 gap-3 md:gap-4">
                  {[
                    { icon: User, label: 'Facematch', color: 'text-green-500' },
                    { icon: FileText, label: 'Documentos', color: 'text-green-500' },
                    { icon: ShieldCheck, label: 'Identidade verificada', color: 'text-green-500' },
                    { icon: Smartphone, label: 'Telefone celular', color: 'text-slate-400' },
                    { icon: FileText, label: 'Termos de uso', color: 'text-slate-400' },
                    { icon: User, label: 'Perfil cadastral', color: 'text-slate-400' },
                    { icon: Scale, label: 'Antecedentes criminais', color: 'text-red-500' },
                    { icon: Scale, label: 'Judicial', color: 'text-yellow-500' },
                    { icon: CreditCard, label: 'Crédito', color: 'text-red-500' },
                    { icon: Share2, label: 'Social', color: 'text-green-500' },
                    { icon: ShieldCheck, label: 'Compliance', color: 'text-green-500' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 md:gap-3 group cursor-pointer">
                      <div className={`${item.color} transition-transform group-hover:scale-110`}>
                        <item.icon size={14} md:size={16} />
                      </div>
                      <span className="text-[10px] md:text-[11px] font-medium text-slate-600">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <h4 className="font-bold text-slate-800">Dados pessoais</h4>
                  <Settings size={14} className="text-slate-400" />
                </div>
                <div className="space-y-2 md:space-y-3">
                  <div>
                    <p className="text-[8px] md:text-[9px] font-bold text-slate-400 uppercase">CPF</p>
                    <p className="text-[11px] md:text-xs font-bold text-slate-700">123.456.789-00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Center & Right Column */}
            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 content-start">
              
              {/* Facematch Card */}
              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100">
                <h4 className="font-bold text-slate-800 mb-4 text-xs md:text-sm">Facematch</h4>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex-1">
                    <div className="aspect-square rounded-xl overflow-hidden border border-slate-100 mb-2">
                      <img 
                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80" 
                        alt="Selfie" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <p className="text-[10px] text-center font-medium text-slate-500">Selfie</p>
                  </div>
                  <X size={16} className="text-slate-300 shrink-0" />
                  <div className="flex-1">
                    <div className="aspect-square rounded-xl overflow-hidden border border-slate-100 mb-2 grayscale-[0.3] brightness-90">
                      <img 
                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&facepad=2.25&w=256&h=256&q=80" 
                        alt="Documento" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <p className="text-[10px] text-center font-medium text-slate-500">Documento</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-bold text-green-500">Muito provável</span>
                    <span className="text-[10px] font-bold text-slate-700">93%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-deep w-[93%]" />
                  </div>
                </div>
              </div>

              {/* Resultado da IA */}
              <div className="bg-[#0A2E52] rounded-2xl p-4 md:p-6 shadow-xl text-white">
                <div className="flex items-center justify-between mb-6 md:mb-8">
                  <div className="flex items-center gap-2">
                    <Zap size={16} md:size={18} className="text-brand-electric" />
                    <h4 className="font-bold text-xs md:text-sm">Resultado da IA</h4>
                    <span className="bg-white/20 text-[7px] md:text-[8px] font-bold px-1 md:px-1.5 py-0.5 rounded uppercase">Beta</span>
                  </div>
                </div>
                
                <div className="mb-6 md:mb-8">
                  <div className="flex items-center gap-2 mb-2 md:mb-3">
                    <BarChart3 size={12} md:size={14} className="text-brand-electric" />
                    <span className="text-[9px] md:text-[10px] font-bold uppercase tracking-wider">Análise de Risco</span>
                  </div>
                  <div className="relative h-2 md:h-2.5 w-full bg-gradient-to-r from-red-500 via-orange-500 via-yellow-500 to-green-500 rounded-full">
                    <motion.div 
                      animate={{ left: ['5%', '10%', '5%'] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 bg-white border-2 border-red-500 rounded-full shadow-lg cursor-pointer" 
                    />
                  </div>
                </div>

                <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2.5 md:py-3 rounded-xl font-black text-[10px] md:text-xs uppercase tracking-widest transition-colors shadow-lg shadow-red-900/20">
                  Alto Risco
                </button>
              </div>

              {/* Identidade Verificada */}
              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <h4 className="font-bold text-slate-800">Identidade verificada</h4>
                  <span className="bg-green-100 text-green-700 text-[8px] md:text-[9px] font-bold px-1.5 md:px-2 py-0.5 rounded uppercase">Conforme</span>
                </div>
                <div className="grid grid-cols-2 gap-x-3 md:gap-x-4 gap-y-2 md:gap-y-3">
                  {[
                    { label: 'Nome', ok: true },
                    { label: 'Biometria', ok: true },
                    { label: 'Data de nascimento', ok: true },
                    { label: 'RG', ok: true },
                    { label: 'CNH', alert: true },
                    { label: 'Nome da mãe', ok: true },
                    { label: 'Nome do pai', ok: true },
                    { label: 'CPF', ok: true },
                    { label: 'Situação cadastral (CPF)', ok: true },
                    { label: 'Possui impedimento (CNH)', ok: true },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5 md:gap-2">
                      {item.ok ? (
                        <Check size={12} md:size={14} className="text-green-500 shrink-0" />
                      ) : item.alert ? (
                        <AlertTriangle size={12} md:size={14} className="text-slate-400 shrink-0" />
                      ) : (
                        <X size={12} md:size={14} className="text-red-500 shrink-0" />
                      )}
                      <span className="text-[9px] md:text-[10px] font-medium text-slate-600 truncate">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Perfil Cadastral */}
              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <h4 className="font-bold text-slate-800">Perfil cadastral</h4>
                  <span className="bg-slate-100 text-slate-500 text-[8px] md:text-[9px] font-bold px-1.5 md:px-2 py-0.5 rounded uppercase">Não Verificado</span>
                </div>
                <div className="grid grid-cols-2 gap-x-3 md:gap-x-4 gap-y-2 md:gap-y-3">
                  {[
                    'E-mails', 'Telefones', 'Endereços', 'Veículos', 
                    'Relacionamentos com Empresas', 'Relacionamentos com Pessoas'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5 md:gap-2 opacity-50">
                      <X size={12} md:size={14} className="text-slate-400 shrink-0" />
                      <span className="text-[9px] md:text-[10px] font-medium text-slate-600 truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Antecedentes Criminais */}
              <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-4 md:mb-6">
                  <h4 className="font-bold text-slate-800">Antecedentes criminais</h4>
                  <span className="bg-red-100 text-red-700 text-[8px] md:text-[9px] font-bold px-1.5 md:px-2 py-0.5 rounded uppercase">Não Conforme</span>
                </div>
                <div className="grid grid-cols-2 gap-x-3 md:gap-x-4 gap-y-2 md:gap-y-3">
                  {[
                    { label: 'Pol. Federal', ok: true },
                    { label: 'Pol. Civil', ok: true },
                    { label: 'Mandados de Prisão', ok: true },
                    { label: 'Justiça TRF-1', ok: true },
                    { label: 'Justiça TRF-2', ok: true },
                    { label: 'Justiça TRF-3', ok: true },
                    { label: 'Justiça TRF-4', ok: true },
                    { label: 'Justiça TRF-5', ok: true },
                    { label: 'Justiça TRF-6', ok: true },
                    { label: 'BPO - Criminal', ok: false },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5 md:gap-2">
                      {item.ok ? (
                        <Check size={12} md:size={14} className="text-green-500 shrink-0" />
                      ) : (
                        <X size={12} md:size={14} className="text-red-500 shrink-0" />
                      )}
                      <span className="text-[9px] md:text-[10px] font-medium text-slate-600 truncate">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Logo = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center ${className}`}>
    <img 
      src="/LOGO-LIBERADO-AZUL.png" 
      alt="Liberado Logo" 
      className="h-8 w-auto" 
      referrerPolicy="no-referrer"
    />
  </div>
);

export default function App() {
  const scrollToForm = () => {
    const formElement = document.getElementById('demonstracao');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen selection:bg-brand-electric selection:text-white">
      <Navbar 
        onOpenModal={scrollToForm} 
      />

      {/* Hero Section */}
      <section id="demonstracao" className="relative pt-32 pb-20 px-6 hero-gradient overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-brand-electric/10 text-brand-electric px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Zap size={14} />
              <span>PESQUISE ANTECEDENTES EM TEMPO REAL</span>
            </div>
            <h1 className="text-[34px] leading-[34px] md:text-[48px] md:leading-[48px] text-brand-deep mb-6">
              Contrate com <span className="text-brand-electric">confiança</span>. Verifique antes de confiar.
            </h1>
            <p className="text-lg text-slate-600 mb-10 max-w-xl leading-relaxed">
              O Liberado App ajuda a sua empresa a verificar o histórico completo dos candidatos, como antecedentes criminais, processos judiciais, índice de turnover e informações sobre benefícios sociais. Um dossiê completo gerado em segundos com uma IA que te ajuda a tomar a decisão correta.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <HeroForm />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-6 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8">
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl font-bold text-brand-deep">
                +<Counter value={400} />
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Clientes<br/>Atendidos</span>
            </div>
            <div className="w-px h-12 bg-slate-200 hidden lg:block"></div>
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl font-bold text-brand-deep">
                +<Counter value={5} /> Milhões
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Consultas<br/>Realizadas</span>
            </div>
            <div className="w-px h-12 bg-slate-200 hidden lg:block"></div>
            <div className="flex flex-col items-center text-center">
              <span className="text-4xl font-bold text-brand-deep">
                <Counter value={100} suffix="%" />
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Segurança no seu processo<br/>de decisão</span>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="riscos" className="py-24 px-6 bg-slate-50 scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl text-brand-deep mb-6">Faça seu RH focar no que é estratégico</h2>
            <p className="text-slate-600 text-lg">
              Contratar errado custa caro. O Liberado App automatiza a burocracia para que sua equipe foque nas pessoas e no crescimento do negócio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[
              { icon: AlertCircle, title: 'Fraudes Internas', desc: 'Prejuízos causados por má conduta e falta de verificação de histórico.' },
              { icon: ShieldCheck, title: 'Danos Reputacionais', desc: 'Sua marca exposta por parcerias ou contratações de alto risco.' },
              { icon: FileText, title: 'Riscos Jurídicos', desc: 'Processos trabalhistas e criminais que poderiam ser evitados com KYE.' }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
              >
                <div className="w-14 h-14 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center mb-6">
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-brand-deep mb-4">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="bg-white rounded-[3rem] p-8 md:p-16 border border-slate-100 shadow-xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-electric/5 rounded-full -mr-32 -mt-32" />
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-brand-deep mb-10 text-center">O real impacto de uma contratação errada</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { label: 'Custo de Substituição', val: '50% a 200%', sub: 'do salário anual' },
                  { label: 'Rotatividade no Brasil', val: '51,3%', sub: 'turnover médio ao ano' },
                  { label: 'Fraudes Corporativas', val: '63%', sub: 'das empresas detectaram' },
                  { label: 'Custo Extra Turnover', val: '1.4x', sub: 'do salário-base' }
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="text-4xl font-bold text-brand-electric mb-2">{stat.val}</p>
                    <p className="text-sm font-bold text-brand-deep uppercase tracking-wider mb-1">{stat.label}</p>
                    <p className="text-xs text-slate-400">{stat.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="consultas" className="py-24 px-6 bg-white scroll-mt-28">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl md:text-5xl text-brand-deep mb-8">
              A solução completa para Background Check
            </h2>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              O Liberado App reúne diversas fontes de dados para gerar uma visão completa sobre candidatos, colaboradores e parceiros. Em poucos segundos é possível verificar:
            </p>
          </div>
          
          <div className="w-full mb-24">
            <ResearchSpheres />
          </div>

          <div className="relative w-full max-w-4xl px-4 md:px-0">
            <img 
              src="/KYC.jpeg" 
              alt="KYE" 
              className="rounded-3xl shadow-2xl object-cover w-full aspect-[4/3] md:aspect-[21/9]"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="absolute -bottom-4 md:-bottom-10 left-1/2 -translate-x-1/2 bg-brand-deep text-white p-4 md:p-8 rounded-2xl md:rounded-3xl shadow-2xl w-[180px] md:w-64 text-left"
            >
              <p className="text-2xl md:text-4xl font-bold mb-1 md:mb-2">
                <Counter value={99.9} decimals={1} suffix="%" />
              </p>
              <p className="text-[8px] md:text-[10px] text-slate-400 uppercase font-bold tracking-widest">Precisão nos dados</p>
              <div className="h-1 w-full bg-white/10 mt-3 md:mt-4 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "99.9%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="h-full bg-brand-electric"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="etapas" className="py-24 px-6 bg-brand-deep text-white overflow-hidden scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl mb-6">Como funciona</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Processo simplificado para que você foque no que importa: a tomada de decisão.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
            {/* Connector Line */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-white/10 z-0" />
            
            {[
              { step: '01', icon: Smartphone, title: 'KYE & Onboarding', desc: 'Entrada de dados via auto-cadastro com prova de vida e validação facial.' },
              { step: '02', icon: Database, title: 'Consulta Multi-Base', desc: 'Consultas de antecedentes criminais, judiciais e financeiros em segundos.' },
              { step: '03', icon: Zap, title: 'Automação com IA', desc: 'Nossa IA processa os riscos e entrega decisões rápidas e assertivas.' },
              { step: '04', icon: FileText, title: 'Dossiê Comprobatório', desc: 'Relatório completo com certidões automáticas direto dos portais oficiais.' },
              { step: '05', icon: ShieldCheck, title: 'Decisão Segura', desc: 'Segurança e rastreabilidade total com data, hora e CPF do usuário.' }
            ].map((item, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-brand-electric rounded-3xl flex items-center justify-center mb-6 shadow-lg shadow-brand-electric/20 group hover:scale-110 transition-transform">
                  <item.icon size={32} />
                </div>
                <span className="text-brand-electric font-display font-bold text-xl mb-2">{item.step}</span>
                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Usage Scenarios Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-brand-electric font-bold text-xs uppercase tracking-widest mb-2">Nossa Plataforma</p>
            <h2 className="text-3xl md:text-5xl text-brand-deep">Como você pode usar?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16">
            {[
              { id: '01', title: 'Consultas unitárias', desc: 'Utilize nossa interface WEB intuitiva para realizar o cadastro e pesquisas sempre que necessário.' },
              { id: '02', title: 'Consultas em massa', desc: 'Faça consultas em massa através de upload de arquivos (CSV ou JSON).' },
              { id: '03', title: 'Análise de Documentos', desc: 'Nossa IA identifica RG/CNH, extrai dados via OCR e valida biometria facial.' },
              { id: '04', title: 'Convites externos', desc: 'Envie convites seguros para permitir que as pessoas façam seu auto-cadastro (SMS ou e-mail)' },
              { id: '05', title: 'Dossiê Comprobatório', desc: 'Exporte relatórios em PDF consolidando dados e atestados de todos os sistemas consultados.' },
              { id: '06', title: 'API REST / ATS', desc: 'Integre seus atuais sistemas de RH e ATS com o Liberado através de API REST.' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-5xl font-display font-bold text-brand-electric mb-6">{item.id}</span>
                <h3 className="text-xl font-bold text-brand-deep mb-4">{item.title}</h3>
                <p className="text-slate-500 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <p className="text-slate-500 text-sm mb-8 italic">Liberadoapp emite certidões oficiais dos antecedentes criminais.</p>
            <button 
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 bg-brand-electric text-white px-10 py-4 rounded-full font-bold hover:bg-brand-deep transition-all shadow-lg"
            >
              Fale com o Consultor <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Segments Section */}
      <section id="segmentos" className="py-24 px-6 bg-slate-50 scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-brand-electric font-bold text-xs uppercase tracking-widest mb-2">Segmentos que usam Liberado</p>
            <h2 className="text-3xl md:text-5xl text-brand-deep">A quem interessa contratar a <span className="text-brand-electric">Plataforma</span></h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { 
                title: 'Recursos humanos', 
                desc: 'Facilite processos de seleção e minimize riscos em admissões. Saiba quem está contratando!',
                img: '/FOTO RH.png'
              },
              { 
                title: 'Transporte e Delivery', 
                desc: 'Garanta a confiabilidade de seus motoristas, motoboys e agregados com verificação completa!',
                img: '/FOTO DELIVERY.png'
              },
              { 
                title: 'Varejo e Supermercados', 
                desc: 'Proteja sua operação de varejo contra perdas e garanta a segurança de seus colaboradores!',
                img: '/FOTO VAREJO.png'
              },
              { 
                title: 'Vigilância e Facilities', 
                desc: 'Proteja condomínios, hospitais e empresas com prestadores de serviços verificados!',
                img: '/FOTO SEGURANÇA.png'
              }
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex flex-col group hover:shadow-xl transition-all duration-500">
                <div className="h-[280px] overflow-hidden relative">
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    referrerPolicy="no-referrer" 
                    loading="lazy"
                  />
                </div>
                <div className="p-6 text-center flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-brand-deep mb-3">{item.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed mb-4 flex-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Fintech & Onboarding', desc: 'Onboarding completo com KYE, prova de vida (liveness) e verificação de identidade para transações seguras.', icon: <ShieldCheck size={20}/> },
              { title: 'Gig Economy', desc: 'Empresas de aplicativos com terceiros atendendo clientes finais com total segurança.', icon: <Zap size={20}/> },
              { title: 'Compliance & Due Diligence', desc: 'Due Diligence e compliance para mitigação de riscos em parcerias e fusões.', icon: <CheckCircle2 size={20}/> },
              { title: 'Homologação de Parceiros', desc: 'Qualificação de fornecedores e homologação de parceiros estratégicos.', icon: <Users size={20}/> },
              { title: 'Instituições de Ensino', desc: 'Verificação de antecedentes criminais para escolas e instituições de ensino.', icon: <ShoppingBag size={20}/> },
              { title: 'Mercado Imobiliário', desc: 'Verificação de histórico para transações de crédito, locação, fiança e imobiliário.', icon: <ArrowRight size={20}/> }
            ].map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4 hover:border-brand-electric/30 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-brand-electric/10 flex items-center justify-center text-brand-electric shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-brand-deep text-sm mb-1">{item.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="planos" className="py-24 px-6 bg-white scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-brand-electric font-bold text-xs uppercase tracking-widest mb-2">Escolha seu plano</p>
            <h2 className="text-3xl md:text-5xl text-brand-deep">Qual o melhor <span className="text-brand-electric">plano</span> para você?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                name: 'Start',
                price: 'R$397,00',
                features: ['Acesso na plataforma', 'Consulta básica online'],
                not: ['Sem consulta via API', 'Não possui relatório', 'Usuários limitados']
              },
              {
                name: 'Basic',
                price: 'R$797,00',
                recommended: true,
                features: ['Acesso na plataforma', 'Consulta básica online', 'Consulta avançada', 'Relatório Dossiê'],
                not: ['Sem consulta via API']
              },
              {
                name: 'Standard',
                price: 'R$1.797,00',
                features: ['Acesso na plataforma', 'Consulta básica online', 'Consulta avançada', 'Integração via API', 'Relatório Dossiê']
              },
              {
                name: 'Enterprise',
                price: 'Consulte-nos',
                features: ['Acesso na plataforma', 'Consulta básica online', 'Consulta avançada', 'Integração via API', 'Relatório Dossiê', 'Suporte dedicado']
              }
            ].map((plan, i) => (
              <div key={i} className={`relative p-8 rounded-3xl border ${plan.recommended ? 'border-brand-electric shadow-xl ring-1 ring-brand-electric' : 'border-slate-100 shadow-sm'} flex flex-col group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 bg-white`}>
                {plan.recommended && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#ffe200] text-brand-deep px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    Recomendamos!
                  </div>
                )}
                <h3 className="text-xl font-bold text-brand-deep mb-2">{plan.name}</h3>
                <div className="mb-8">
                  <span className="text-3xl font-bold text-brand-deep">{plan.price}</span>
                  {plan.price !== 'Consulte-nos' && <span className="text-slate-400 text-sm">/mês</span>}
                  {plan.price !== 'Consulte-nos' && (
                    <div className="mt-2 text-[10px] font-bold text-brand-electric bg-brand-electric/5 py-1 px-2 rounded-lg inline-block">
                      Profissionais de RH: Desconto Especial
                    </div>
                  )}
                </div>
                
                <ul className="space-y-4 mb-10 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs font-medium text-slate-600">
                      <CheckCircle2 className="text-brand-electric shrink-0" size={14} />
                      <span>{f}</span>
                    </li>
                  ))}
                  {plan.not?.map((f, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs font-medium text-slate-400">
                      <X className="text-red-400 shrink-0" size={14} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={scrollToForm}
                  className={`w-full py-3 rounded-full font-bold text-sm text-center transition-all ${plan.recommended ? 'bg-[#ffe200] text-brand-deep shadow-lg shadow-[#ffe200]/20' : 'border border-brand-electric text-brand-electric hover:bg-brand-electric/5'}`}
                >
                  Fale com o consultor
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl text-brand-deep mb-6">Por que escolher o Liberado?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Plataforma Completa', desc: 'Background check e análise de risco em um único sistema intuitivo.' },
              { title: 'API para Integração', desc: 'Conecte com seu ATS, CRM ou ERP de forma simples e rápida.' },
              { title: 'Monitoramento Contínuo', desc: 'Receba alertas quando ocorrer mudanças no histórico de pessoas.' },
              { title: 'Escalabilidade', desc: 'Processamos milhares de verificações por dia com alta performance.' }
            ].map((card, i) => (
              <div key={i} className="p-8 rounded-3xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold text-brand-deep mb-4">{card.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <button 
              onClick={scrollToForm}
              className="inline-block bg-brand-deep text-white px-10 py-4 rounded-full font-bold hover:bg-brand-electric transition-all shadow-xl shadow-brand-deep/20"
            >
              Conhecer todos os diferenciais
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-brand-deep text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="text-4xl mb-6">O que dizem nossos clientes</h2>
              <p className="text-slate-400">Líderes de RH e Compliance que já transformaram seus processos com o Liberado.</p>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { name: 'Dufry', role: 'Cliente', logo: '/Dufry logo.jpg', text: 'O Liberado nos ajuda a contratar com mais segurança, garantindo que os candidatos já passaram por uma avaliação confiável.' },
                { name: 'Cervejaria Proibida', role: 'Cliente', logo: '/proibida logo.jpg', text: 'O Liberado é um parceiro essencial na verificação de dados e análise de crédito, trazendo mais segurança para nossas vendas e mais agilidade nas contratações.' }
              ].map((t, i) => (
                <div key={i} className="bg-white/5 p-8 rounded-3xl border border-white/10 flex flex-col h-full">
                  <p className="text-lg italic mb-8 text-slate-300">"{t.text}"</p>
                  <div className="mt-auto flex items-center gap-5">
                    <div className="w-16 h-16 rounded-2xl bg-white p-2 flex items-center justify-center overflow-hidden shrink-0 shadow-lg">
                      <img src={t.logo} alt={t.name} className="max-w-full max-h-full object-contain scale-110" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">{t.name}</p>
                      <p className="text-xs text-brand-electric font-bold uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Security & LGPD */}
      <section id="seguranca" className="py-24 px-6 bg-slate-50 scroll-mt-28">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="w-20 h-20 bg-brand-electric/10 text-brand-electric rounded-3xl flex items-center justify-center shrink-0">
            <Lock size={40} />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl text-brand-deep mb-4">Segurança de dados e Compliance LGPD</h2>
            <p className="text-slate-600 leading-relaxed">
              Tratamos a segurança como prioridade máxima. Toda a nossa infraestrutura é criptografada e operamos em total conformidade com a Lei Geral de Proteção de Dados (LGPD), garantindo que as consultas sejam feitas de forma ética e legal.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-brand-electric rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl shadow-brand-electric/30">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-0 left-0 w-40 h-40 border-4 border-white rounded-full -ml-24 -mt-24" />
            <div className="absolute bottom-0 right-0 w-60 h-60 border-4 border-white rounded-full -mr-40 -mb-40" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl mb-8">Tome decisões com mais segurança agora.</h2>
            <p className="text-white/80 text-lg mb-12 max-w-2xl mx-auto">
              Junte-se a centenas de empresas que utilizam o Liberado App para construir equipes e parcerias de confiança.
            </p>
            <div className="flex justify-center">
              <button 
                onClick={scrollToForm}
                className="bg-brand-cta text-brand-deep px-12 py-5 rounded-full font-bold text-lg hover:bg-brand-cta-hover transition-all shadow-xl flex items-center gap-3"
              >
                Solicitar demonstração <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 pt-20 pb-10 px-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
            <div className="col-span-2 lg:col-span-2">
              <Logo className="mb-6" />
              <p className="text-slate-500 text-sm max-w-xs leading-relaxed mb-6">
                Facilite processos de seleção e minimize riscos em admissões. Saiba quem está contratando!
              </p>
              <div className="flex gap-4">
                <a href="https://www.linkedin.com/company/liberadoapp/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-brand-electric hover:text-white transition-all">
                  <Linkedin size={20} />
                </a>
                <a href="https://www.instagram.com/liberadoapp/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-brand-electric hover:text-white transition-all">
                  <Instagram size={20} />
                </a>
                <a href="https://www.youtube.com/@Liberadoapp-ts4tn" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-brand-electric hover:text-white transition-all">
                  <Youtube size={20} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-brand-deep mb-6">Produto</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#solucao" className="hover:text-brand-electric">Funcionalidades</a></li>
                <li><a href={API_DOCS_LINK} target="_blank" rel="noreferrer" className="hover:text-brand-electric">API Docs</a></li>
                <li><a href="#precos" className="hover:text-brand-electric">Preços</a></li>
                <li><a href="#como-funciona" className="hover:text-brand-electric">Integrações</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-brand-deep mb-6">Segmentos</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-brand-electric">RH & Recrutamento</a></li>
                <li><a href="#" className="hover:text-brand-electric">Varejo</a></li>
                <li><a href="#" className="hover:text-brand-electric">Logística</a></li>
                <li><a href="#" className="hover:text-brand-electric">Fintechs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-brand-deep mb-6">Empresa</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-brand-electric">Sobre nós</a></li>
                <li><a href="#" className="hover:text-brand-electric">Carreiras</a></li>
                <li><a href="#" className="hover:text-brand-electric">Contato</a></li>
                <li><a href="#" className="hover:text-brand-electric">Blog</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <p>© 2026 Liberado App. Todos os direitos reservados.</p>
            <div className="flex gap-8">
              <a href="https://www.liberadoapp.com/termos-de-uso/" target="_blank" rel="noreferrer" className="hover:text-brand-deep">Termos de Uso</a>
              <a href="https://www.liberadoapp.com/politica-e-privacidade/" target="_blank" rel="noreferrer" className="hover:text-brand-deep">Privacidade</a>
              <a href="https://www.liberadoapp.com/politica-e-privacidade/" target="_blank" rel="noreferrer" className="hover:text-brand-deep">LGPD</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
