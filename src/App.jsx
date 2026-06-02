import React, { useState } from "react";
import {
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  Wallet,
  Settings,
  Bitcoin,
  ChevronLeft,
  ChevronRight,
  Search,
  Bell,
  ChevronDown,
  Hexagon,
  Coins,
} from "lucide-react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

// --- DONNÉES DE SIMULATION (MOCK DATA) ---
const cryptoOverview = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    price: 71842.0,
    change: 2.34,
    icon: <Bitcoin className="h-6 w-6 text-white" />,
    color: "from-amber-500 to-orange-600",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    price: 3892.45,
    change: 1.87,
    icon: <Hexagon className="h-6 w-6 text-white" />,
    color: "from-indigo-500 to-purple-600",
  },
  {
    name: "Solana",
    symbol: "SOL",
    price: 178.32,
    change: -0.54,
    icon: <Coins className="h-6 w-6 text-white" />,
    color: "from-emerald-400 to-cyan-500",
  },
];

const cryptoData = [
  { rank: 1, name: "Bitcoin", symbol: "BTC", price: 71842.0, change: 2.34, marketCap: 1412000000000, color: "from-amber-500 to-orange-600" },
  { rank: 2, name: "Ethereum", symbol: "ETH", price: 3892.45, change: 1.87, marketCap: 468000000000, color: "from-indigo-500 to-purple-600" },
  { rank: 3, name: "Solana", symbol: "SOL", price: 178.32, change: -0.54, marketCap: 82000000000, color: "from-emerald-400 to-cyan-500" },
  { rank: 4, name: "BNB", symbol: "BNB", price: 612.18, change: 0.92, marketCap: 91000000000, color: "from-yellow-400 to-yellow-600" },
  { rank: 5, name: "XRP", symbol: "XRP", price: 0.5234, change: -1.23, marketCap: 28000000000, color: "from-slate-400 to-slate-600" },
];

const chartData = [
  { day: "Lun", price: 67850 },
  { day: "Mar", price: 68200 },
  { day: "Mer", price: 66900 },
  { day: "Jeu", price: 69100 },
  { day: "Ven", price: 70500 },
  { day: "Sam", price: 71200 },
  { day: "Dim", price: 71842 },
];

function formatMarketCap(value) {
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
  return `$${(value / 1e6).toFixed(2)}M`;
}

// --- SOUS-COMPOSANTS INTEGRÉS ---

function Sidebar({ collapsed, setCollapsed }) {
  const navItems = [
    { icon: LayoutDashboard, label: "Tableau de bord", active: true },
    { icon: TrendingUp, label: "Marchés", active: false },
    { icon: Wallet, label: "Portefeuille", active: false },
    { icon: Settings, label: "Paramètres", active: false },
  ];

  return (
    <aside className={`fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-zinc-800 bg-zinc-950 transition-all duration-300 ${collapsed ? "w-20" : "w-64"}`}>
      <div className="flex h-16 items-center justify-between border-b border-zinc-800 px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-600">
            <Bitcoin className="h-6 w-6 text-white" />
          </div>
          {!collapsed && <span className="text-xl font-bold text-white">CryptoVault</span>}
        </div>
        <button onClick={() => setCollapsed(!collapsed)} className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-zinc-900 hover:text-white">
          {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </button>
      </div>

      <nav className="flex-1 space-y-2 p-4">
        {navItems.map((item, index) => (
          <button key={index} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-all duration-200 ${item.active ? "bg-gradient-to-r from-amber-500/20 to-orange-600/20 text-amber-500" : "text-zinc-400 hover:bg-zinc-900 hover:text-white"}`}>
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!collapsed && <span className="font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="border-t border-zinc-800 p-4">
        {!collapsed && (
          <div className="rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-600/10 p-4">
            <p className="text-sm font-medium text-white">Upgrade to Pro</p>
            <p className="mt-1 text-xs text-zinc-400">Débloquez toutes les fonctionnalités</p>
            <button className="mt-3 w-full rounded-lg bg-gradient-to-r from-amber-500 to-orange-600 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90">
              Mettre à niveau
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-zinc-800 bg-zinc-950/80 px-6 backdrop-blur-xl">
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-400" />
        <input type="text" placeholder="Rechercher une crypto, un marché..." className="h-11 w-full rounded-xl border border-zinc-800 bg-zinc-900 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500" />
      </div>

      <div className="flex items-center gap-4">
        <button className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white">
          <Bell className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-xs font-bold text-white">3</span>
        </button>

        <button className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 transition-colors hover:bg-zinc-800">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 text-sm font-bold text-white">JD</div>
          <div className="hidden text-left md:block">
            <p className="text-sm font-medium text-white">Jean Dupont</p>
            <p className="text-xs text-zinc-400">Pro Member</p>
          </div>
          <ChevronDown className="h-4 w-4 text-zinc-400" />
        </button>
      </div>
    </header>
  );
}

function CryptoCard({ name, symbol, price, change, icon, color }) {
  const isPositive = change >= 0;
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-6 transition-all duration-300 hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/10">
      <div className={`absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-30 bg-gradient-to-br ${color}`} />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${color}`}>{icon}</div>
          <div>
            <h3 className="font-semibold text-white">{name}</h3>
            <p className="text-sm text-zinc-400">{symbol}</p>
          </div>
        </div>
        <div className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium ${isPositive ? "bg-emerald-500/20 text-emerald-500" : "bg-red-500/20 text-red-500"}`}>
          {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
          {isPositive ? "+" : ""}{change.toFixed(2)}%
        </div>
      </div>
      <div className="mt-6">
        <p className="text-3xl font-bold text-white">${price.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
        <p className="mt-1 text-sm text-zinc-400">Prix actuel</p>
      </div>
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 shadow-xl">
        <p className="text-sm font-medium text-zinc-400">{label}</p>
        <p className="mt-1 text-lg font-bold text-white">${payload[0].value.toLocaleString()}</p>
      </div>
    );
  }
  return null;
}

function PriceChart() {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Évolution du Bitcoin</h2>
          <p className="text-sm text-zinc-400">7 derniers jours</p>
        </div>
        <div className="flex items-center gap-2">
          {["1J", "7J", "1M", "3M", "1A"].map((period, idx) => (
            <button key={period} className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${idx === 1 ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white" : "text-zinc-400 hover:bg-zinc-800 hover:text-white"}`}>
              {period}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl bg-zinc-800/50 p-4">
          <p className="text-xs text-zinc-400">Prix le plus haut</p>
          <p className="mt-1 text-lg font-bold text-white">$71,842</p>
        </div>
        <div className="rounded-xl bg-zinc-800/50 p-4">
          <p className="text-xs text-zinc-400">Prix le plus bas</p>
          <p className="mt-1 text-lg font-bold text-white">$66,900</p>
        </div>
        <div className="rounded-xl bg-zinc-800/50 p-4">
          <p className="text-xs text-zinc-400">Variation</p>
          <p className="mt-1 text-lg font-bold text-emerald-500">+5.88%</p>
        </div>
        <div className="rounded-xl bg-zinc-800/50 p-4">
          <p className="text-xs text-zinc-400">Volume 24h</p>
          <p className="mt-1 text-lg font-bold text-white">$45.3B</p>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#a1a1aa", fontSize: 12 }} />
            <YAxis domain={["dataMin - 1000", "dataMax + 1000"]} axisLine={false} tickLine={false} tick={{ fill: "#a1a1aa", fontSize: 12 }} tickFormatter={(val) => `$${(val / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="price" stroke="#f59e0b" strokeWidth={3} fill="url(#colorPrice)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function CryptoTable() {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900">
      <div className="flex items-center justify-between border-b border-zinc-800 p-6">
        <div>
          <h2 className="text-xl font-bold text-white">Top Cryptomonnaies</h2>
          <p className="text-sm text-zinc-400">Classement par capitalisation boursière</p>
        </div>
        <button className="rounded-lg bg-zinc-800 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700">Voir tout</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800 text-left">
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">Rang</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">Nom</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">Prix</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">24h %</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">Cap. Boursière</th>
            </tr>
          </thead>
          <tbody>
            {cryptoData.map((crypto) => {
              const isPositive = crypto.change >= 0;
              return (
                <tr key={crypto.rank} className="border-b border-zinc-800 transition-colors last:border-0 hover:bg-zinc-800/50">
                  <td className="px-6 py-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800 text-sm font-bold text-white">{crypto.rank}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl text-white bg-gradient-to-br ${crypto.color}`}>
                        <span className="text-sm font-bold">{crypto.symbol.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-semibold text-white">{crypto.name}</p>
                        <p className="text-sm text-zinc-400">{crypto.symbol}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4"><span className="font-semibold text-white">${crypto.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span></td>
                  <td className="px-6 py-4">
                    <div className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-sm font-medium ${isPositive ? "bg-emerald-500/20 text-emerald-500" : "bg-red-500/20 text-red-500"}`}>
                      {isPositive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                      {isPositive ? "+" : ""}{crypto.change.toFixed(2)}%
                    </div>
                  </td>
                  <td className="px-6 py-4"><span className="font-medium text-white">{formatMarketCap(crypto.marketCap)}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// --- COMPOSANT PRINCIPAL ---
export default function Dashboard() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans antialiased">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <main className={`flex-1 transition-all duration-300 ${collapsed ? "pl-20" : "pl-64"}`}>
        <Header />
        <div className="p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white">Bonjour, Jean 👋</h1>
            <p className="mt-1 text-zinc-400">Voici un aperçu de votre portefeuille et des marchés crypto.</p>
          </div>

          <div className="mb-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {cryptoOverview.map((crypto) => (
              <CryptoCard key={crypto.symbol} {...crypto} />
            ))}
          </div>

          <div className="mb-8">
            <PriceChart />
          </div>

          <CryptoTable />
        </div>
      </main>
    </div>
  );
}