'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  IndianRupee,
  Leaf,
  MapPin,
  Menu,
  PackageCheck,
  PlusCircle,
  Search,
  Sparkles,
  TrendingUp,
  User,
  UsersRound,
  X,
  type LucideIcon,
} from 'lucide-react';
import { SamagnaLogo } from '@/components/ui/SamagnaLogo';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';

type CommunitySection = 'records' | 'profile' | 'orders' | 'shg' | 'support';
type InterfaceMode = 'standard' | 'easy';

interface CommunityBatchRecord {
  id: string;
  batchCode: string;
  produce: string;
  collectorName: string;
  shgName: string;
  district: string;
  centre: string;
  weightKg: number;
  ratePerKg: number;
  status: 'Verified' | 'In Transit' | 'Settled' | 'Pending Check';
  recordedAt: string;
}

interface MarketPriceItem {
  id: string;
  name: string;
  odiaName: string;
  mspPerKg: number;
  marketAvgPerKg: number;
  unit: string;
  gradeNote: string;
  trend: 'up' | 'stable';
}

const INITIAL_RECORDS: CommunityBatchRecord[] = [
  {
    id: 'rec-1',
    batchCode: 'OD-KND-4012',
    produce: 'Wild Forest Honey',
    collectorName: 'Sita Majhi',
    shgName: 'Maa Tarini SHG',
    district: 'Kandhamal',
    centre: 'Phulbani Collection Centre',
    weightKg: 42.5,
    ratePerKg: 320,
    status: 'Settled',
    recordedAt: 'Today, 09:40 AM',
  },
  {
    id: 'rec-2',
    batchCode: 'OD-KPT-4019',
    produce: 'Sal Seeds (Cleaned)',
    collectorName: 'Ramesh Sabar',
    shgName: 'Banadurga SHG',
    district: 'Koraput',
    centre: 'Jeypore Procurement Hub',
    weightKg: 118.0,
    ratePerKg: 45,
    status: 'Verified',
    recordedAt: 'Today, 11:15 AM',
  },
  {
    id: 'rec-3',
    batchCode: 'OD-SNG-4024',
    produce: 'Mahua Flower (Dried)',
    collectorName: 'Laxmi Munda',
    shgName: 'Prakruti Mahila Sangha',
    district: 'Sundargarh',
    centre: 'Bonai Forest Depot',
    weightKg: 86.0,
    ratePerKg: 58,
    status: 'In Transit',
    recordedAt: 'Yesterday, 04:20 PM',
  },
  {
    id: 'rec-4',
    batchCode: 'OD-KJR-4031',
    produce: 'Deseeded Tamarind',
    collectorName: 'Budhia Naik',
    shgName: 'Sabuja Sathi SHG',
    district: 'Keonjhar',
    centre: 'Ghatagaon Centre',
    weightKg: 64.0,
    ratePerKg: 92,
    status: 'Pending Check',
    recordedAt: 'Yesterday, 02:05 PM',
  },
];

const MARKET_PRICES: MarketPriceItem[] = [
  {
    id: 'honey',
    name: 'Wild Forest Honey',
    odiaName: 'ଜଙ୍ଗଲୀ ମହୁ',
    mspPerKg: 320,
    marketAvgPerKg: 345,
    unit: 'kg',
    gradeNote: 'Moisture < 20%, filtered',
    trend: 'up',
  },
  {
    id: 'sal',
    name: 'Sal Seeds',
    odiaName: 'ଶାଳ ମଞ୍ଜି',
    mspPerKg: 45,
    marketAvgPerKg: 48,
    unit: 'kg',
    gradeNote: 'Sun-dried, decorticated',
    trend: 'stable',
  },
  {
    id: 'mahua',
    name: 'Mahua Flower (Dried)',
    odiaName: 'ମହୁଲ ଫୁଲ',
    mspPerKg: 58,
    marketAvgPerKg: 62,
    unit: 'kg',
    gradeNote: 'Clean, moisture < 12%',
    trend: 'up',
  },
  {
    id: 'tamarind',
    name: 'Deseeded Tamarind',
    odiaName: 'ତେନ୍ତୁଳି',
    mspPerKg: 92,
    marketAvgPerKg: 98,
    unit: 'kg',
    gradeNote: 'Fibre-free, Grade A',
    trend: 'up',
  },
  {
    id: 'lac',
    name: 'Stick Lac',
    odiaName: 'ଲାଖ',
    mspPerKg: 275,
    marketAvgPerKg: 290,
    unit: 'kg',
    gradeNote: 'Dry Kusumi / Rangeeni',
    trend: 'stable',
  },
  {
    id: 'amla',
    name: 'Amla (Dried)',
    odiaName: 'ଅଁଳା',
    mspPerKg: 65,
    marketAvgPerKg: 70,
    unit: 'kg',
    gradeNote: 'Desiccated, spotless',
    trend: 'stable',
  },
];

const ODISHA_DISTRICTS = [
  'Kandhamal',
  'Koraput',
  'Sundargarh',
  'Keonjhar',
  'Rayagada',
  'Kalahandi',
  'Malkangiri',
  'Nabarangpur',
  'Gajapati',
  'Sambalpur',
];

const NAV_ITEMS: { id: CommunitySection; label: string; icon: LucideIcon }[] = [
  { id: 'records', label: 'Community Hub', icon: ClipboardList },
  { id: 'orders', label: 'Orders & Dispatch', icon: PackageCheck },
  { id: 'shg', label: 'SHG & Payments', icon: UsersRound },
  { id: 'profile', label: 'Profile & Mode', icon: User },
  { id: 'support', label: 'Help & Support', icon: HelpCircle },
];

function statusVariant(status: CommunityBatchRecord['status']): 'success' | 'warning' | 'info' | 'neutral' {
  switch (status) {
    case 'Settled':
      return 'success';
    case 'Verified':
      return 'info';
    case 'In Transit':
      return 'warning';
    default:
      return 'neutral';
  }
}

export function CommunityPortalView() {
  const [activeSection, setActiveSection] = useState<CommunitySection>('records');
  const [mode, setMode] = useState<InterfaceMode>('standard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [records, setRecords] = useState<CommunityBatchRecord[]>(INITIAL_RECORDS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('All Districts');
  const [showRecordModal, setShowRecordModal] = useState(false);

  // New collection form state
  const [formProduce, setFormProduce] = useState(MARKET_PRICES[0].name);
  const [formCollector, setFormCollector] = useState('');
  const [formShg, setFormShg] = useState('Maa Tarini SHG');
  const [formDistrict, setFormDistrict] = useState('Kandhamal');
  const [formCentre, setFormCentre] = useState('Phulbani Collection Centre');
  const [formWeight, setFormWeight] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredRecords = useMemo(() => {
    return records.filter((r) => {
      const matchesDistrict =
        selectedDistrict === 'All Districts' || r.district === selectedDistrict;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        r.batchCode.toLowerCase().includes(q) ||
        r.produce.toLowerCase().includes(q) ||
        r.collectorName.toLowerCase().includes(q) ||
        r.shgName.toLowerCase().includes(q);
      return matchesDistrict && matchesQuery;
    });
  }, [records, searchQuery, selectedDistrict]);

  const totals = useMemo(() => {
    const totalKg = records.reduce((acc, r) => acc + r.weightKg, 0);
    const totalValue = records.reduce((acc, r) => acc + r.weightKg * r.ratePerKg, 0);
    const settledCount = records.filter((r) => r.status === 'Settled' || r.status === 'Verified').length;
    const uniqueShgs = new Set(records.map((r) => r.shgName)).size;
    return { totalKg, totalValue, settledCount, uniqueShgs };
  }, [records]);

  const analyticsByProduce = useMemo(() => {
    const map = new Map<string, number>();
    records.forEach((r) => {
      map.set(r.produce, (map.get(r.produce) ?? 0) + r.weightKg);
    });
    const maxVal = Math.max(...Array.from(map.values()), 1);
    return Array.from(map.entries()).map(([name, kg]) => ({
      name,
      kg,
      pct: Math.round((kg / maxVal) * 100),
    }));
  }, [records]);

  const handleRecordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const weight = parseFloat(formWeight);
    if (!formCollector.trim() || Number.isNaN(weight) || weight <= 0) return;

    const priceItem = MARKET_PRICES.find((p) => p.name === formProduce) ?? MARKET_PRICES[0];
    const newRecord: CommunityBatchRecord = {
      id: `rec-${Date.now()}`,
      batchCode: `OD-${formDistrict.slice(0, 3).toUpperCase()}-${Math.floor(4050 + Math.random() * 900)}`,
      produce: formProduce,
      collectorName: formCollector.trim(),
      shgName: formShg.trim() || 'Community SHG',
      district: formDistrict,
      centre: formCentre.trim() || `${formDistrict} Collection Centre`,
      weightKg: weight,
      ratePerKg: priceItem.mspPerKg,
      status: 'Pending Check',
      recordedAt: 'Just now',
    };

    setRecords((prev) => [newRecord, ...prev]);
    setFormCollector('');
    setFormWeight('');
    setShowRecordModal(false);
    setToastMessage(`Batch ${newRecord.batchCode} recorded (${weight} kg ${formProduce}).`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="min-h-screen bg-cream text-forest flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-forest text-cream border-r border-white/10">
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2.5">
            <SamagnaLogo size="sm" />
          </Link>
        </div>

        <div className="px-4 py-3">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-widest text-cream/50 mb-2">
            Community Portal
          </p>
          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-terracotta text-warm-white shadow-xs'
                      : 'text-cream/80 hover:bg-white/10 hover:text-warm-white'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-white/10 space-y-3">
          <div className="rounded-xl bg-white/5 p-3 border border-white/10">
            <div className="flex items-center justify-between text-xs text-cream/80 mb-1.5">
              <span className="font-medium">Interface Mode</span>
              <span className="text-terracotta font-semibold uppercase">{mode}</span>
            </div>
            <button
              type="button"
              onClick={() => setMode((m) => (m === 'standard' ? 'easy' : 'standard'))}
              className="w-full text-xs py-1.5 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-cream transition-colors"
            >
              Switch to {mode === 'standard' ? 'Easy Mode' : 'Standard Mode'}
            </button>
          </div>
          <Link
            href="/"
            className="flex items-center gap-2 text-xs text-cream/70 hover:text-warm-white px-2 py-1"
          >
            <ArrowLeft size={14} />
            <span>Back to Samagna Home</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-warm-white/90 backdrop-blur-md border-b border-mist-border px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-mist-border text-forest hover:bg-cream"
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-serif text-xl sm:text-2xl font-normal text-forest">
                  Community Portal
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  <Leaf size={12} /> All Odisha
                </span>
              </div>
              <p className="text-xs sm:text-sm text-moss">
                For forest produce collectors &amp; SHGs — record harvests, check MSP rates, and track settlements.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setMode((m) => (m === 'standard' ? 'easy' : 'standard'))}
              className="hidden sm:inline-flex"
            >
              <Sparkles size={14} className="mr-1.5 text-terracotta" />
              {mode === 'easy' ? 'Easy Mode On' : 'Easy Mode'}
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setShowRecordModal(true)}
            >
              <PlusCircle size={15} className="mr-1.5" />
              Record Produce
            </Button>
          </div>
        </header>

        {/* Toast Notification */}
        {toastMessage && (
          <div className="mx-4 sm:mx-6 lg:mx-8 mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
              <span>{toastMessage}</span>
            </div>
            <button type="button" onClick={() => setToastMessage(null)} className="text-emerald-700 hover:text-emerald-950">
              <X size={15} />
            </button>
          </div>
        )}

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 space-y-6 pb-24 lg:pb-10">
          {activeSection === 'records' && (
            <>
              {/* Summary KPIs */}
              <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <Card className="p-4 bg-warm-white border border-mist-border">
                  <p className="text-xs font-medium text-moss uppercase tracking-wider">Total Produce Recorded</p>
                  <p className="mt-1.5 font-serif text-2xl text-forest">{totals.totalKg.toFixed(1)} kg</p>
                  <p className="mt-1 text-xs text-moss">{records.length} active batches</p>
                </Card>
                <Card className="p-4 bg-warm-white border border-mist-border">
                  <p className="text-xs font-medium text-moss uppercase tracking-wider">Estimated MSP Value</p>
                  <p className="mt-1.5 font-serif text-2xl text-forest">
                    ₹{totals.totalValue.toLocaleString('en-IN')}
                  </p>
                  <p className="mt-1 text-xs text-emerald-700 font-medium">100% direct-to-account</p>
                </Card>
                <Card className="p-4 bg-warm-white border border-mist-border">
                  <p className="text-xs font-medium text-moss uppercase tracking-wider">Verified / Settled</p>
                  <p className="mt-1.5 font-serif text-2xl text-forest">{totals.settledCount}</p>
                  <p className="mt-1 text-xs text-moss">Quality &amp; weight confirmed</p>
                </Card>
                <Card className="p-4 bg-warm-white border border-mist-border">
                  <p className="text-xs font-medium text-moss uppercase tracking-wider">Participating SHGs</p>
                  <p className="mt-1.5 font-serif text-2xl text-forest">{totals.uniqueShgs}</p>
                  <p className="mt-1 text-xs text-moss">Across Odisha forest districts</p>
                </Card>
              </section>

              {/* Quick Actions Strip */}
              <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  type="button"
                  onClick={() => setShowRecordModal(true)}
                  className="flex items-center gap-2.5 p-3.5 rounded-xl bg-terracotta text-warm-white font-medium text-sm hover:opacity-95 transition-opacity text-left"
                >
                  <PlusCircle size={18} className="shrink-0" />
                  <span>Record New Harvest</span>
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('msp-rates-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-2.5 p-3.5 rounded-xl bg-warm-white border border-mist-border text-forest font-medium text-sm hover:bg-cream transition-colors text-left"
                >
                  <IndianRupee size={18} className="text-terracotta shrink-0" />
                  <span>Check MSP Rates</span>
                </button>
                <button
                  type="button"
                  onClick={() => document.getElementById('batch-tracking-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center gap-2.5 p-3.5 rounded-xl bg-warm-white border border-mist-border text-forest font-medium text-sm hover:bg-cream transition-colors text-left"
                >
                  <PackageCheck size={18} className="text-emerald-700 shrink-0" />
                  <span>Track My Batches</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection('shg')}
                  className="flex items-center gap-2.5 p-3.5 rounded-xl bg-warm-white border border-mist-border text-forest font-medium text-sm hover:bg-cream transition-colors text-left"
                >
                  <UsersRound size={18} className="text-forest shrink-0" />
                  <span>SHG Settlements</span>
                </button>
              </section>

              {/* Batch Tracking Table */}
              <section id="batch-tracking-section" className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-xl text-forest">Recent Community Batches</h2>
                    <p className="text-xs text-moss">Live weighment, verification, and settlement status</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-moss" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search batch, produce, SHG..."
                        className="pl-8 pr-3 py-1.5 text-sm rounded-lg border border-mist-border bg-warm-white text-forest focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                      />
                    </div>
                    <select
                      value={selectedDistrict}
                      onChange={(e) => setSelectedDistrict(e.target.value)}
                      className="px-3 py-1.5 text-sm rounded-lg border border-mist-border bg-warm-white text-forest focus:outline-none"
                    >
                      <option value="All Districts">All Districts</option>
                      {ODISHA_DISTRICTS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <Card className="overflow-hidden bg-warm-white border border-mist-border">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-cream/70 border-b border-mist-border text-xs uppercase text-moss">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Batch</th>
                          <th className="px-4 py-3 font-semibold">Produce</th>
                          <th className="px-4 py-3 font-semibold">Collector / SHG</th>
                          {mode === 'standard' && <th className="px-4 py-3 font-semibold">District &amp; Centre</th>}
                          <th className="px-4 py-3 font-semibold text-right">Weight</th>
                          <th className="px-4 py-3 font-semibold text-right">MSP Value</th>
                          <th className="px-4 py-3 font-semibold">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-mist-border">
                        {filteredRecords.map((rec) => (
                          <tr key={rec.id} className="hover:bg-cream/40 transition-colors">
                            <td className="px-4 py-3 font-mono text-xs font-semibold text-forest">
                              {rec.batchCode}
                              <div className="font-sans font-normal text-[11px] text-moss">{rec.recordedAt}</div>
                            </td>
                            <td className="px-4 py-3 font-medium text-forest">{rec.produce}</td>
                            <td className="px-4 py-3">
                              <div className="font-medium text-forest">{rec.collectorName}</div>
                              <div className="text-xs text-moss">{rec.shgName}</div>
                            </td>
                            {mode === 'standard' && (
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-1 text-forest">
                                  <MapPin size={12} className="text-terracotta shrink-0" />
                                  <span>{rec.district}</span>
                                </div>
                                <div className="text-xs text-moss">{rec.centre}</div>
                              </td>
                            )}
                            <td className="px-4 py-3 text-right font-medium">{rec.weightKg.toFixed(1)} kg</td>
                            <td className="px-4 py-3 text-right font-medium">
                              ₹{(rec.weightKg * rec.ratePerKg).toLocaleString('en-IN')}
                            </td>
                            <td className="px-4 py-3">
                              <StatusBadge variant={statusVariant(rec.status)}>{rec.status}</StatusBadge>
                            </td>
                          </tr>
                        ))}
                        {filteredRecords.length === 0 && (
                          <tr>
                            <td colSpan={7} className="px-4 py-8 text-center text-sm text-moss">
                              No matching community batches found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </section>

              {/* Market & MSP Price Reference + Analytics */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <section id="msp-rates-section" className="xl:col-span-2 space-y-3">
                  <div>
                    <h2 className="font-serif text-xl text-forest">Odisha MSP &amp; Market Price Reference</h2>
                    <p className="text-xs text-moss">Transparent floor rates across forest produce</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {MARKET_PRICES.map((item) => (
                      <Card key={item.id} className="p-4 bg-warm-white border border-mist-border flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-medium text-forest">{item.name}</h3>
                            <p className="text-xs text-moss">{item.odiaName}</p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full bg-cream text-forest">
                            <TrendingUp size={12} className="text-emerald-600" />
                            {item.trend === 'up' ? 'High Demand' : 'Stable'}
                          </span>
                        </div>
                        <div className="mt-3 pt-3 border-t border-mist-border flex items-baseline justify-between">
                          <div>
                            <span className="text-xs text-moss">MSP Floor: </span>
                            <span className="font-serif text-lg text-forest">₹{item.mspPerKg}/{item.unit}</span>
                          </div>
                          <div className="text-xs text-moss">
                            Avg Market: <span className="font-medium text-forest">₹{item.marketAvgPerKg}</span>
                          </div>
                        </div>
                        <p className="mt-1.5 text-[11px] text-moss">{item.gradeNote}</p>
                      </Card>
                    ))}
                  </div>
                </section>

                {mode === 'standard' && (
                  <section className="space-y-3">
                    <div>
                      <h2 className="font-serif text-xl text-forest flex items-center gap-2">
                        <BarChart3 size={18} className="text-terracotta" />
                        <span>Produce Breakdown</span>
                      </h2>
                      <p className="text-xs text-moss">Recorded volume by produce type</p>
                    </div>
                    <Card className="p-4 bg-warm-white border border-mist-border space-y-3.5">
                      {analyticsByProduce.map((item) => (
                        <div key={item.name} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-forest">{item.name}</span>
                            <span className="text-moss">{item.kg.toFixed(1)} kg</span>
                          </div>
                          <div className="h-2 w-full rounded-full bg-cream overflow-hidden">
                            <div
                              className="h-full rounded-full bg-terracotta transition-all"
                              style={{ width: `${item.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </Card>
                  </section>
                )}
              </div>
            </>
          )}

          {activeSection === 'orders' && (
            <Card className="p-6 bg-warm-white border border-mist-border space-y-4">
              <h2 className="font-serif text-xl text-forest">Orders &amp; Dispatch</h2>
              <p className="text-sm text-moss">
                Active procurement requests from regional collection centres and verified buyers across Odisha.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-cream/60 border border-mist-border space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold">ORD-OD-8821</span>
                    <StatusBadge variant="info">Open Request</StatusBadge>
                  </div>
                  <p className="font-medium text-forest">Wild Forest Honey — 250 kg</p>
                  <p className="text-xs text-moss">Destination: Bhubaneswar Central Processing Unit • ₹340/kg</p>
                </div>
                <div className="p-4 rounded-xl bg-cream/60 border border-mist-border space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold">ORD-OD-8814</span>
                    <StatusBadge variant="success">Dispatch Scheduled</StatusBadge>
                  </div>
                  <p className="font-medium text-forest">Sal Seeds (Cleaned) — 500 kg</p>
                  <p className="text-xs text-moss">Destination: Koraput Regional Depot • ₹47/kg</p>
                </div>
              </div>
            </Card>
          )}

          {activeSection === 'shg' && (
            <Card className="p-6 bg-warm-white border border-mist-border space-y-4">
              <h2 className="font-serif text-xl text-forest">SHG &amp; Payment Details</h2>
              <p className="text-sm text-moss">
                Direct-to-account MSP settlements with zero intermediary deductions.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-cream/60 border border-mist-border">
                  <p className="text-xs text-moss">Primary SHG</p>
                  <p className="font-medium text-forest mt-0.5">Maa Tarini SHG</p>
                </div>
                <div className="p-4 rounded-xl bg-cream/60 border border-mist-border">
                  <p className="text-xs text-moss">Settlement Mode</p>
                  <p className="font-medium text-forest mt-0.5">Direct Bank Transfer (DBT)</p>
                </div>
                <div className="p-4 rounded-xl bg-cream/60 border border-mist-border">
                  <p className="text-xs text-moss">Last Payout</p>
                  <p className="font-medium text-emerald-700 mt-0.5">₹13,600 • Settled</p>
                </div>
              </div>
            </Card>
          )}

          {activeSection === 'profile' && (
            <Card className="p-6 bg-warm-white border border-mist-border space-y-4 max-w-2xl">
              <h2 className="font-serif text-xl text-forest">Collector Profile &amp; Interface Mode</h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-mist-border">
                  <span className="text-moss">Interface Mode</span>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setMode((m) => (m === 'standard' ? 'easy' : 'standard'))}
                  >
                    {mode === 'standard' ? 'Standard (Full Analytics)' : 'Easy Mode (Simplified)'}
                  </Button>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-mist-border">
                  <span className="text-moss">Operating Region</span>
                  <span className="font-medium text-forest">All Odisha Forest Districts</span>
                </div>
              </div>
            </Card>
          )}

          {activeSection === 'support' && (
            <Card className="p-6 bg-warm-white border border-mist-border space-y-4 max-w-2xl">
              <h2 className="font-serif text-xl text-forest">Help &amp; Support</h2>
              <p className="text-sm text-moss">
                Need help with digital weighment, moisture grading, or MSP settlement? Contact your nearest Collection Centre facilitator or use the Samagna Assistant.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/verify">
                  <Button variant="secondary" size="sm">Verify a Batch Code</Button>
                </Link>
                <Link href="/collector">
                  <Button variant="primary" size="sm">Open Collector App</Button>
                </Link>
              </div>
            </Card>
          )}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-warm-white border-t border-mist-border flex items-center justify-around py-2 px-1">
        {NAV_ITEMS.slice(0, 4).map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveSection(item.id)}
              className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg text-[11px] font-medium ${
                active ? 'text-terracotta' : 'text-moss'
              }`}
            >
              <Icon size={18} />
              <span>{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/40" onClick={() => setMobileMenuOpen(false)} />
          <div className="relative w-64 max-w-full bg-forest text-cream h-full p-4 flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <SamagnaLogo size="sm" />
              <button type="button" onClick={() => setMobileMenuOpen(false)} className="text-cream/80">
                <X size={18} />
              </button>
            </div>
            <nav className="mt-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium ${
                      active ? 'bg-terracotta text-warm-white' : 'text-cream/80 hover:bg-white/10'
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Record Produce Modal */}
      {showRecordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <Card className="w-full max-w-md p-6 bg-warm-white border border-mist-border space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl text-forest">Record Forest Produce</h3>
              <button
                type="button"
                onClick={() => setShowRecordModal(false)}
                className="text-moss hover:text-forest"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleRecordSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium text-moss mb-1">Produce</label>
                <select
                  value={formProduce}
                  onChange={(e) => setFormProduce(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-mist-border bg-white text-forest"
                >
                  {MARKET_PRICES.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} (MSP ₹{p.mspPerKg}/kg)
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-moss mb-1">Collector Name</label>
                  <input
                    type="text"
                    required
                    value={formCollector}
                    onChange={(e) => setFormCollector(e.target.value)}
                    placeholder="e.g. Sita Majhi"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-mist-border bg-white text-forest"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-moss mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.5"
                    required
                    value={formWeight}
                    onChange={(e) => setFormWeight(e.target.value)}
                    placeholder="e.g. 25.5"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-mist-border bg-white text-forest"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-moss mb-1">District</label>
                  <select
                    value={formDistrict}
                    onChange={(e) => setFormDistrict(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-mist-border bg-white text-forest"
                  >
                    {ODISHA_DISTRICTS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-moss mb-1">SHG Name</label>
                  <input
                    type="text"
                    value={formShg}
                    onChange={(e) => setFormShg(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-mist-border bg-white text-forest"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-moss mb-1">Collection Centre</label>
                <input
                  type="text"
                  value={formCentre}
                  onChange={(e) => setFormCentre(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-mist-border bg-white text-forest"
                />
              </div>
              <div className="pt-2 flex items-center justify-end gap-2">
                <Button type="button" variant="secondary" size="sm" onClick={() => setShowRecordModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm">
                  Save Batch
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
