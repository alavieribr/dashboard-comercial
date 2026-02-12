import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadialBarChart, RadialBar, Cell, PieChart, Pie } from 'recharts';

const salesData = [
  { id: 'A', calls: 25, callsTarget: 40, visits: 23, visitsTarget: 20, proposals: 12, proposalsTarget: 20, orderIncome: 65, orderIncomeTarget: 100, invoiced: 45, invoicedTarget: 100, oe: 0.504 },
  { id: 'B', calls: 37, callsTarget: 40, visits: 11, visitsTarget: 20, proposals: 31, proposalsTarget: 20, orderIncome: 73, orderIncomeTarget: 100, invoiced: 55, invoicedTarget: 100, oe: 0.774 },
  { id: 'C', calls: 5, callsTarget: 40, visits: 41, visitsTarget: 20, proposals: 18, proposalsTarget: 20, orderIncome: 204, orderIncomeTarget: 100, invoiced: 47, invoicedTarget: 100, oe: 0.809 },
  { id: 'D', calls: 12, callsTarget: 40, visits: 21, visitsTarget: 20, proposals: 7, proposalsTarget: 20, orderIncome: 65, orderIncomeTarget: 80, invoiced: 89, invoicedTarget: 80, oe: 0.718 },
  { id: 'E', calls: 41, callsTarget: 40, visits: 6, visitsTarget: 20, proposals: 14, proposalsTarget: 20, orderIncome: 91, orderIncomeTarget: 80, invoiced: 18, invoicedTarget: 80, oe: 0.563 },
];

const departmentData = {
  calls: 120, callsTarget: 200,
  visits: 102, visitsTarget: 100,
  proposals: 82, proposalsTarget: 100,
  orderIncome: 498, orderIncomeTarget: 460,
  invoiced: 254, invoicedTarget: 460,
  oe: 0.672
};

const KPICard = ({ title, actual, target, unit = '', prefix = '', isCurrency = false }) => {
  const percentage = (actual / target) * 100;
  const isAbove = percentage >= 100;
  const displayValue = isCurrency ? actual.toLocaleString('pt-BR') : actual;
  const displayTarget = isCurrency ? target.toLocaleString('pt-BR') : target;
  
  return (
    <div className="bg-white rounded-xl p-5 shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300">
      <div className="flex justify-between items-start mb-3">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</span>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${isAbove ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
          {percentage.toFixed(0)}%
        </span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-slate-800">{prefix}{displayValue}</span>
        <span className="text-sm text-slate-400">{unit}</span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${isAbove ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' : 'bg-gradient-to-r from-amber-400 to-amber-500'}`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
        <span className="text-xs text-slate-500 whitespace-nowrap">Meta: {prefix}{displayTarget}{unit}</span>
      </div>
    </div>
  );
};

const GaugeChart = ({ value, label }) => {
  const percentage = value * 100;
  const data = [{ name: 'OE', value: percentage, fill: percentage >= 70 ? '#10b981' : percentage >= 50 ? '#f59e0b' : '#ef4444' }];
  
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-20">
        <ResponsiveContainer width="100%" height={80}>
          <RadialBarChart 
            cx="50%" 
            cy="100%" 
            innerRadius="70%" 
            outerRadius="100%" 
            startAngle={180} 
            endAngle={0} 
            data={data}
          >
            <RadialBar dataKey="value" cornerRadius={10} background={{ fill: '#e2e8f0' }} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-end justify-center pb-1">
          <span className="text-xl font-bold text-slate-700">{percentage.toFixed(1)}%</span>
        </div>
      </div>
      <span className="text-xs text-slate-500 mt-1">{label}</span>
    </div>
  );
};

const SalesPersonCard = ({ data }) => {
  const metrics = [
    { key: 'calls', label: 'Ligações', actual: data.calls, target: data.callsTarget },
    { key: 'visits', label: 'Visitas', actual: data.visits, target: data.visitsTarget },
    { key: 'proposals', label: 'Propostas', actual: data.proposals, target: data.proposalsTarget },
    { key: 'orderIncome', label: 'Pedidos (R$ K)', actual: data.orderIncome, target: data.orderIncomeTarget },
    { key: 'invoiced', label: 'Faturado (R$ K)', actual: data.invoiced, target: data.invoicedTarget },
  ];
  
  const oePercentage = data.oe * 100;
  const oeColor = oePercentage >= 70 ? 'text-emerald-600' : oePercentage >= 50 ? 'text-amber-600' : 'text-red-500';
  const oeBg = oePercentage >= 70 ? 'bg-emerald-50 border-emerald-200' : oePercentage >= 50 ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200';
  
  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-5 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <span className="text-white font-bold text-lg">{data.id}</span>
          </div>
          <span className="text-white font-semibold">Vendedor {data.id}</span>
        </div>
        <div className={`px-3 py-1.5 rounded-lg border ${oeBg}`}>
          <span className={`font-bold ${oeColor}`}>OE: {oePercentage.toFixed(1)}%</span>
        </div>
      </div>
      <div className="p-4">
        <div className="space-y-3">
          {metrics.map(metric => {
            const pct = (metric.actual / metric.target) * 100;
            const isAbove = pct >= 100;
            return (
              <div key={metric.key}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-medium text-slate-600">{metric.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-700">{metric.actual}</span>
                    <span className="text-xs text-slate-400">/ {metric.target}</span>
                    <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${isAbove ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {pct.toFixed(0)}%
                    </span>
                  </div>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${isAbove ? 'bg-emerald-500' : 'bg-amber-500'}`}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const ComparisonChart = ({ title, dataKey, targetKey, label }) => {
  const chartData = salesData.map(s => ({
    name: `Vendedor ${s.id}`,
    Realizado: s[dataKey],
    Meta: s[targetKey],
  }));
  
  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-5">
      <h3 className="text-sm font-semibold text-slate-700 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartData} barGap={2}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
          <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1e293b', 
              border: 'none', 
              borderRadius: '8px',
              color: '#fff',
              fontSize: '12px'
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          <Bar dataKey="Realizado" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Meta" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

const RankingTable = () => {
  const ranked = [...salesData].sort((a, b) => b.oe - a.oe);
  
  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden">
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-5 py-4">
        <h3 className="text-white font-semibold">Ranking de Eficiência Geral (OE)</h3>
        <p className="text-slate-300 text-xs mt-1">20% Pedidos + 40% Faturado + 20% Propostas + 10% Visitas + 10% Ligações</p>
      </div>
      <div className="divide-y divide-slate-100">
        {ranked.map((seller, idx) => {
          const oePercentage = seller.oe * 100;
          const medalColors = ['bg-yellow-400', 'bg-slate-300', 'bg-amber-600'];
          return (
            <div key={seller.id} className="flex items-center justify-between px-5 py-4 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${idx < 3 ? medalColors[idx] + ' text-white' : 'bg-slate-200 text-slate-600'}`}>
                  {idx + 1}º
                </div>
                <div>
                  <span className="font-semibold text-slate-700">Vendedor {seller.id}</span>
                  <div className="flex gap-3 mt-1 text-xs text-slate-500">
                    <span>Pedidos: R$ {seller.orderIncome}K</span>
                    <span>•</span>
                    <span>Faturado: R$ {seller.invoiced}K</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${oePercentage >= 70 ? 'bg-emerald-500' : oePercentage >= 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                    style={{ width: `${oePercentage}%` }}
                  />
                </div>
                <span className={`font-bold text-lg ${oePercentage >= 70 ? 'text-emerald-600' : oePercentage >= 50 ? 'text-amber-600' : 'text-red-500'}`}>
                  {oePercentage.toFixed(1)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const FinancialChart = () => {
  const data = salesData.map(s => ({
    name: s.id,
    'Pedidos (R$ K)': s.orderIncome,
    'Faturado (R$ K)': s.invoiced,
  }));
  
  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-5">
      <h3 className="text-sm font-semibold text-slate-700 mb-4">Performance Financeira por Vendedor</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} barGap={2}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
          <YAxis tick={{ fontSize: 11, fill: '#64748b' }} tickFormatter={(v) => `R$ ${v}K`} />
          <Tooltip 
            formatter={(value) => [`R$ ${value}K`, '']}
            contentStyle={{ 
              backgroundColor: '#1e293b', 
              border: 'none', 
              borderRadius: '8px',
              color: '#fff',
              fontSize: '12px'
            }}
          />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          <Bar dataKey="Pedidos (R$ K)" fill="#6366f1" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Faturado (R$ K)" fill="#10b981" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default function SalesDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard Comercial</h1>
                  <p className="text-slate-400 text-sm">Departamento de Vendas • Sotreq</p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-slate-700/50 rounded-lg px-4 py-2">
                <span className="text-slate-400 text-xs">Período</span>
                <p className="text-white font-semibold">Janeiro 2026</p>
              </div>
              <div className="bg-blue-500/20 border border-blue-400/30 rounded-lg px-4 py-2">
                <span className="text-blue-300 text-xs">OE Departamento</span>
                <p className="text-blue-100 font-bold text-lg">{(departmentData.oe * 100).toFixed(1)}%</p>
              </div>
            </div>
          </div>
          
          {/* Tabs */}
          <div className="mt-6 flex gap-2">
            {[
              { id: 'overview', label: 'Visão Geral' },
              { id: 'individual', label: 'Performance Individual' },
              { id: 'ranking', label: 'Ranking' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id 
                    ? 'bg-white text-slate-800 shadow-lg' 
                    : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* KPIs do Departamento */}
            <section>
              <h2 className="text-lg font-semibold text-slate-700 mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                Indicadores do Departamento
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <KPICard title="Ligações" actual={departmentData.calls} target={departmentData.callsTarget} />
                <KPICard title="Visitas" actual={departmentData.visits} target={departmentData.visitsTarget} />
                <KPICard title="Propostas" actual={departmentData.proposals} target={departmentData.proposalsTarget} />
                <KPICard title="Pedidos" actual={departmentData.orderIncome} target={departmentData.orderIncomeTarget} prefix="R$ " unit="K" isCurrency />
                <KPICard title="Faturamento" actual={departmentData.invoiced} target={departmentData.invoicedTarget} prefix="R$ " unit="K" isCurrency />
              </div>
            </section>

            {/* Gráficos Comparativos */}
            <section>
              <h2 className="text-lg font-semibold text-slate-700 mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                Análise Comparativa
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <FinancialChart />
                <ComparisonChart title="Propostas: Realizado vs Meta" dataKey="proposals" targetKey="proposalsTarget" />
              </div>
            </section>

            {/* Atividades */}
            <section>
              <h2 className="text-lg font-semibold text-slate-700 mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
                Atividades Comerciais
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ComparisonChart title="Ligações: Realizado vs Meta" dataKey="calls" targetKey="callsTarget" />
                <ComparisonChart title="Visitas: Realizado vs Meta" dataKey="visits" targetKey="visitsTarget" />
              </div>
            </section>
          </div>
        )}

        {activeTab === 'individual' && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-slate-700 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
              Performance Individual dos Vendedores
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {salesData.map(seller => (
                <SalesPersonCard key={seller.id} data={seller} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'ranking' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <RankingTable />
              </div>
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-lg border border-slate-100 p-6">
                  <h3 className="text-sm font-semibold text-slate-700 mb-4">Eficiência Geral (OE)</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {salesData.map(s => (
                      <GaugeChart key={s.id} value={s.oe} label={`Vendedor ${s.id}`} />
                    ))}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl shadow-lg p-6 text-white">
                  <h3 className="font-semibold mb-4">Legenda OE</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-emerald-500"></div>
                      <span>≥ 70% - Excelente</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-amber-500"></div>
                      <span>50-69% - Regular</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full bg-red-500"></div>
                      <span>&lt; 50% - Atenção</span>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-600">
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong>Fórmula OE:</strong><br/>
                      20% Pedidos + 40% Faturado + 20% Propostas + 10% Visitas + 10% Ligações
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">Dashboard Comercial Sotreq © 2026</p>
          <p className="text-slate-500 text-xs">Última atualização: Janeiro 2026</p>
        </div>
      </footer>
    </div>
  );
}
