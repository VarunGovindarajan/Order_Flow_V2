import { NavLink, useLocation } from 'react-router-dom';
import { cn } from '../../utils';
import {
  LayoutDashboard, ShoppingCart, FlaskConical, Package,
  AlertTriangle, Brain, Wrench, CheckSquare, BookOpen,
  Settings, Shield, ChevronRight,
  ClipboardList,
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/failure-lab', label: 'Telecom SRE Lab', icon: FlaskConical, livePill: true },
  { path: '/simulator', label: 'Order Simulator', icon: ShoppingCart },
  { path: '/orders', label: 'Orders', icon: Package },
  { path: '/incidents', label: 'Incidents', icon: AlertTriangle },
  { path: '/diagnosis', label: 'AI Diagnosis', icon: Brain },
  { path: '/resolution', label: 'Resolution Center', icon: Wrench },
  { path: '/approvals', label: 'Approvals', icon: CheckSquare },
  { path: '/investigations', label: 'Investigations', icon: ClipboardList },
  { path: '/audit', label: 'Audit & Learning', icon: BookOpen },
  { path: '/policies', label: 'Policies', icon: Settings },
];

interface SidebarProps {
  pendingApprovals?: number;
  activeIncidents?: number;
  openInvestigations?: number;
}

export function Sidebar({ pendingApprovals = 0, activeIncidents = 0, openInvestigations = 0 }: SidebarProps) {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-white border-r border-slate-200 flex flex-col z-30 text-slate-700 shadow-sm">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-slate-200">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-purple-50 border border-purple-200 flex items-center justify-center flex-shrink-0 shadow-sm">
            <Shield className="w-4 h-4 text-purple-600" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-purple-600 leading-none tracking-[0.16em]">ORDERFLOW</p>
            <p className="text-xs font-bold text-slate-900 leading-tight tracking-wide mt-0.5">TELECOM SRE</p>
          </div>
        </div>
        <div className="mt-2.5 flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[11px] text-slate-500">Bandwidth Sentinel Active</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <p className="px-2.5 mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
          SRE Control Plane
        </p>
        <div className="space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path ||
              (item.path !== '/' && location.pathname.startsWith(item.path));
            const badge = item.path === '/approvals' ? pendingApprovals :
              item.path === '/incidents' ? activeIncidents :
              item.path === '/investigations' ? openInvestigations : 0;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={cn(
                  'flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-all group border',
                  isActive
                    ? 'border-purple-200 bg-purple-50 text-purple-700 font-semibold shadow-sm'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                )}
              >
                <Icon className={cn(
                  'w-4 h-4 flex-shrink-0',
                  isActive ? 'text-purple-600' : 'text-slate-400 group-hover:text-slate-600'
                )} />
                <span className="flex-1 truncate">{item.label}</span>
                {item.livePill && (
                  <span className={cn(
                    'text-[10px] px-2 py-0.5 rounded-full font-semibold',
                    isActive ? 'bg-purple-600 text-white' : 'bg-purple-100 text-purple-700'
                  )}>
                    Live
                  </span>
                )}
                {badge > 0 && !item.livePill && (
                  <span className={cn(
                    'text-[10px] px-1.5 py-0.5 rounded-full font-semibold',
                    isActive ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-600'
                  )}>
                    {badge}
                  </span>
                )}
                {isActive && !item.livePill && <ChevronRight className="w-3 h-3 text-purple-600 flex-shrink-0" />}
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-slate-200">
        <div className="text-[11px] text-slate-500">
          <p className="font-medium text-slate-700">OrderFlow Sentinel</p>
          <p>3 Error Domains · 9 SRE Tools</p>
        </div>
      </div>
    </aside>
  );
}

// ─── Main Layout ────────────────────────────────────────────────────────────
interface LayoutProps {
  children: React.ReactNode;
  pendingApprovals?: number;
  activeIncidents?: number;
  openInvestigations?: number;
}

export function Layout({ children, pendingApprovals, activeIncidents, openInvestigations }: LayoutProps) {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar pendingApprovals={pendingApprovals} activeIncidents={activeIncidents} openInvestigations={openInvestigations} />
      <main className="ml-60 min-h-screen">
        {children}
      </main>
    </div>
  );
}

// ─── Page Header ────────────────────────────────────────────────────────────
interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}
export function PageHeader({ title, subtitle, action, icon }: PageHeaderProps) {
  return (
    <div className="bg-white border-b border-slate-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {icon && (
            <div className="w-8 h-8 rounded-lg bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
              {icon}
            </div>
          )}
          <div>
            <h1 className="text-base font-semibold text-slate-800">{title}</h1>
            {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
          </div>
        </div>
        {action}
      </div>
    </div>
  );
}
