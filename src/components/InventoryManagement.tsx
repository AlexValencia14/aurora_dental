import React, { useState, useEffect } from 'react';
import { 
  Plus, Download, Search, Package, 
  AlertTriangle, AlertCircle, Truck,
  MoreVertical, Minus, User, Phone,
  Loader2
} from 'lucide-react';
import { InventoryItem } from '../types';
import { cn } from '../types';
import { supabase } from '../lib/supabase';

export default function InventoryManagement() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const providers = [
    { name: 'Henry Schein', role: 'Medical Supplies', contact: 'Jane Doe', phone: '(555) 012-3456', initial: 'H', color: 'text-blue-500' },
    { name: 'Patterson Dental', role: 'Equipment & Service', contact: 'John Smith', phone: '(555) 098-7654', initial: 'P', color: 'text-amber-600' },
    { name: 'Darby Dental', role: 'General Supplies', contact: 'Mike Ross', phone: '(555) 234-5678', initial: 'D', color: 'text-purple-600' }
  ];

  useEffect(() => {
    fetchInventory();

    const subscription = supabase
      .channel('inventory_changes')
      .on('postgres_changes' as any, { event: '*', table: 'inventory' }, () => {
        fetchInventory();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  const fetchInventory = async () => {
    try {
      const { data, error } = await supabase
        .from('inventory')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;

      const formatted: InventoryItem[] = (data || []).map(item => ({
        id: item.id,
        name: item.name,
        sku: item.sku,
        category: item.category,
        stock: item.stock,
        unit: item.unit,
        status: item.status as any,
        image: item.image_url
      }));

      setInventory(formatted);
    } catch (error) {
      console.error('Error fetching inventory:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStock = async (id: string, newStock: number) => {
    if (newStock < 0) return;
    
    // Determine new status based on stock
    let status: 'in-stock' | 'low' | 'critical' = 'in-stock';
    if (newStock <= 5) status = 'critical';
    else if (newStock <= 15) status = 'low';

    try {
      const { error } = await supabase
        .from('inventory')
        .update({ stock: newStock, status })
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      console.error('Error updating stock:', error);
    }
  };

  const filteredInventory = inventory.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center bg-slate-50">
        <Loader2 className="size-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-hidden">
      <main className="flex-1 w-full max-w-[1440px] mx-auto p-6 md:p-8 lg:px-10 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Inventory & Provider Management</h1>
            <p className="text-slate-500">Monitor stock levels, manage orders, and track supplier relationships.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors shadow-sm">
              <Download className="size-4" /> Export Report
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-500 text-white font-semibold text-sm hover:bg-blue-600 transition-colors shadow-sm shadow-blue-200">
              <Plus className="size-4" /> Add New Item
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Items', value: inventory.length.toString(), trend: '+5%', color: 'blue' },
            { label: 'Low Stock Alerts', value: inventory.filter(i => i.status === 'low').length.toString(), trend: 'Attention', color: 'amber' },
            { label: 'Critical Stock', value: inventory.filter(i => i.status === 'critical').length.toString(), trend: 'Action Needed', color: 'red' },
            { label: 'Total Providers', value: '8', trend: 'Active', color: 'purple' }
          ].map((kpi, i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className={cn("p-2 rounded-lg", kpi.color === 'blue' ? 'bg-blue-50 text-blue-500' : kpi.color === 'amber' ? 'bg-amber-50 text-amber-500' : kpi.color === 'red' ? 'bg-red-50 text-red-500' : 'bg-purple-50 text-purple-500')}>
                  {i === 0 ? <Package /> : i === 1 ? <AlertTriangle /> : i === 2 ? <AlertTriangle /> : <Truck />}
                </div>
                <span className={cn("flex items-center text-xs font-bold px-2 py-1 rounded-full", kpi.trend.includes('+') ? 'text-emerald-600 bg-emerald-50' : 'text-slate-500 bg-slate-50')}>
                  {kpi.trend}
                </span>
              </div>
              <p className="text-sm font-medium text-slate-500">{kpi.label}</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{kpi.value}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-6 h-full overflow-hidden">
          <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-6 w-full sm:w-auto">
                <h3 className="text-lg font-bold text-slate-900 whitespace-nowrap">Current Stock</h3>
              </div>
              <div className="w-full sm:w-auto relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 size-4" />
                <input 
                  className="w-full sm:w-64 pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 text-slate-900 placeholder:text-slate-400" 
                  placeholder="Search SKU, Item name..." 
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-200">
                    <th className="py-3 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-1/3">Item Details</th>
                    <th className="py-3 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                    <th className="py-3 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Stock Level</th>
                    <th className="py-3 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="py-3 px-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredInventory.map((item) => (
                    <tr key={item.id} className="group hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="size-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center overflow-hidden p-1">
                            {item.image ? (
                              <img alt={item.name} className="w-full h-full object-contain" src={item.image} />
                            ) : (
                              <Package className="size-5 text-slate-300" />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900">{item.name}</p>
                            <p className="text-xs text-slate-500 font-mono">SKU: {item.sku}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-sm text-slate-600">{item.category}</td>
                      <td className="py-4 px-4 text-center">
                        <span className="text-lg font-bold text-slate-900">{item.stock}</span>
                        <span className="text-xs text-slate-500 ml-1">{item.unit}</span>
                      </td>
                      <td className="py-4 px-4">
                        <div className={cn(
                          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
                          item.status === 'critical' ? 'bg-red-50 text-red-700 border-red-100' : 
                          item.status === 'low' ? 'bg-amber-50 text-amber-700 border-amber-100' : 
                          'bg-emerald-50 text-emerald-700 border-emerald-100'
                        )}>
                          <span className={cn("w-1.5 h-1.5 rounded-full mr-1.5", item.status === 'critical' ? 'bg-red-500' : item.status === 'low' ? 'bg-amber-500' : 'bg-emerald-500')}></span>
                          {item.status === 'in-stock' ? 'In Stock' : item.status === 'low' ? 'Low Stock' : 'Critical'}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => updateStock(item.id, item.stock - 1)}
                            className="size-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition-colors"
                          >
                            <Minus className="size-4" />
                          </button>
                          <button 
                            onClick={() => updateStock(item.id, item.stock + 1)}
                            className="size-8 flex items-center justify-center rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors shadow-sm shadow-blue-200"
                          >
                            <Plus className="size-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredInventory.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-slate-500 text-sm">
                        No inventory items found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="w-full lg:w-96 flex-shrink-0 flex flex-col gap-6">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900">Provider Directory</h3>
                <a className="text-sm font-semibold text-blue-500 hover:underline" href="#">View All</a>
              </div>
              <div className="space-y-4">
                {providers.map((p, i) => (
                  <div key={i} className="p-4 rounded-lg bg-slate-50 border border-slate-100 group hover:border-blue-500/30 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        <div className={cn("size-10 rounded-full bg-white flex items-center justify-center text-lg font-bold shadow-sm", p.color)}>
                          {p.initial}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">{p.name}</p>
                          <p className="text-xs text-slate-500">{p.role}</p>
                        </div>
                      </div>
                      <button className="text-slate-400 hover:text-blue-500 transition-colors">
                        <MoreVertical className="size-5" />
                      </button>
                    </div>
                    <div className="mt-3 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <User className="size-3.5 text-slate-400" />
                        Contact: {p.contact}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <Phone className="size-3.5 text-slate-400" />
                        {p.phone}
                      </div>
                    </div>
                    <button className="mt-3 w-full py-2 text-xs font-semibold text-blue-500 bg-blue-500/10 rounded-md hover:bg-blue-500 hover:text-white transition-all">
                      Place Order
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
