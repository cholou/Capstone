import { useState } from 'react';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  ClipboardList, 
  Package, 
  Users, 
  BarChart3, 
  UserCircle, 
  LogOut, 
  TrendingUp, 
  TrendingDown, 
  AlertCircle,
  Search,
  Plus,
  Filter,
  Car,
  ChevronRight,
  Clock,
  Lock,
  Printer,
  History
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type View = 'dashboard' | 'pos' | 'job-orders' | 'inventory' | 'customers' | 'reports' | 'users' | 'history';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [userRole, setUserRole] = useState<'Administrator' | 'Customer'>('Administrator');
  const [requestedService, setRequestedService] = useState<string | null>(null);
  const [showSlip, setShowSlip] = useState(false);

  const stats = [
    { label: 'Daily Sales', value: '₱45,210', trend: '+12.4% vs yesterday', trendType: 'up' },
    { label: 'Pending Jobs', value: '18', trend: '5 Urgent requests', trendType: 'down' },
    { label: 'In Stock', value: '1,240', trend: '85% Capacity', trendType: 'neutral' },
    { label: 'Low Stock', value: '04', trend: 'Requires Action', trendType: 'down', alert: true },
  ];

  const recentActivity = [
    { name: 'Engine Oil Change', desc: 'Toyota Vios (ABC-123)', price: '₱2,450' },
    { name: 'Brake Pad Replacement', desc: 'Honda Civic (XYZ-789)', price: '₱4,200' },
    { name: 'New Battery (Motolite)', desc: 'Inventory Sale', price: '₱5,800' },
    { name: 'Full Diagnostics', desc: 'Isuzu D-Max (WER-456)', price: '₱1,200' },
    { name: 'Transmission Fluid', desc: 'Mitsubishi Xpander (LKL-901)', price: '₱3,100' },
  ];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen w-full flex bg-bg">
        {/* Left Side: Branding/Image */}
        <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden items-center justify-center p-12">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute inset-0 border-[40px] border-white/10 rounded-full -top-1/4 -left-1/4 animate-pulse" />
            <div className="absolute inset-0 border-[20px] border-accent/20 rounded-full top-1/4 left-1/2 w-96 h-96" />
          </div>
          <div className="relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 flex justify-center"
            >
              <div className="bg-accent p-6 rounded-3xl shadow-xl rotate-3">
                 <Car className="w-16 h-16 text-white" />
              </div>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl font-black text-white tracking-[-2px] mb-4"
            >
              JUVEL AUTO
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-white/60 text-lg max-w-md mx-auto"
            >
              Commercial Auto Services Management System. Precision. Power. Professionalism.
            </motion.p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
          <div className="w-full max-w-md space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-primary tracking-tight">Command Center</h2>
              <p className="text-gray-500 mt-2 font-medium">Select access level to continue</p>
            </div>

            <div className="grid grid-cols-2 gap-4 p-1 bg-bg rounded-2xl">
              <button 
                onClick={() => setUserRole('Administrator')}
                className={`py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${userRole === 'Administrator' ? 'bg-primary text-white shadow-lg' : 'text-gray-400 hover:text-primary'}`}
              >
                Staff / Admin
              </button>
              <button 
                onClick={() => setUserRole('Customer')}
                className={`py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${userRole === 'Customer' ? 'bg-accent text-white shadow-lg' : 'text-gray-400 hover:text-primary'}`}
              >
                Customer
              </button>
            </div>

            <form className="space-y-6" onSubmit={(e) => { 
                e.preventDefault(); 
                setIsAuthenticated(true); 
                if (userRole === 'Customer') setCurrentView('job-orders' as View);
              }}>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-gray-400 tracking-wider">Username</label>
                <div className="relative">
                  <UserCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="text" 
                    placeholder="admin_juvel"
                    className="w-full pl-12 pr-4 py-4 bg-bg border-none rounded-2xl focus:ring-2 focus:ring-accent transition-all font-medium"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-gray-400 tracking-wider">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 bg-bg border-none rounded-2xl focus:ring-2 focus:ring-accent transition-all font-medium"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center text-sm font-semibold text-gray-500 cursor-pointer">
                  <input type="checkbox" className="mr-2 rounded border-gray-300 text-accent focus:ring-accent" />
                  Remember me
                </label>
                <button type="button" className="text-sm font-bold text-accent hover:text-orange-600">Forgot Password?</button>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className={`w-full py-4 text-white rounded-2xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-2 ${userRole === 'Customer' ? 'bg-accent shadow-accent/20' : 'bg-primary shadow-primary/20'}`}
              >
                {userRole === 'Customer' ? 'Start Service Request' : 'Login to Command Center'}
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="stat-card"
          >
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2 leading-none">
                {stat.label}
              </div>
              <div className={`text-3xl font-black tracking-[-1.5px] ${stat.alert ? 'text-red-500' : 'text-primary'}`}>
                {stat.value}
              </div>
            </div>
            <div className={`text-[11px] font-bold mt-4 flex items-center ${
              stat.trendType === 'up' ? 'text-emerald-500' : 
              stat.trendType === 'down' ? 'text-red-500' : 'text-gray-400'
            }`}>
              {stat.trendType === 'up' && <TrendingUp className="w-3 h-3 mr-1" />}
              {stat.trendType === 'down' && (stat.alert ? <AlertCircle className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />)}
              {stat.trend}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lower Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 content-box">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-black tracking-tight uppercase">Sales Overview</h2>
            <div className="flex items-center gap-4 text-gray-400">
               <span className="text-[10px] font-bold uppercase tracking-widest">Last 7 Days</span>
               <BarChart3 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex-grow flex items-end gap-3 min-h-[240px] pt-4">
            {[40, 65, 50, 90, 75, 45, 80].map((height, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ delay: 0.3 + (i * 0.1), duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`flex-grow rounded-t-lg transition-all duration-300 group relative ${i === 3 ? 'bg-accent' : 'bg-primary/80 hover:bg-primary'}`}
              >
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  {height}%
                </div>
              </motion.div>
            ))}
          </div>
          <div className="flex justify-between mt-6 px-2 text-[10px] font-black text-gray-400 uppercase tracking-tighter">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>

        <div className="content-box">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-black tracking-tight uppercase">Recent Activity</h2>
            <History className="w-4 h-4 text-gray-400" />
          </div>
          <div className="space-y-5 overflow-y-auto pr-1">
            {recentActivity.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
                className="flex justify-between items-center group cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="font-bold text-sm group-hover:text-accent transition-colors">{item.name}</div>
                  <div className="text-[11px] text-gray-400 font-bold uppercase tracking-wide">{item.desc}</div>
                </div>
                <div className="font-black text-primary text-sm shrink-0 ml-4">{item.price}</div>
              </motion.div>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            className="w-full mt-auto pt-6 text-xs font-black text-accent uppercase tracking-widest text-center"
          >
            View Full Report
          </motion.button>
        </div>
      </div>
    </div>
  );

  const renderPOS = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Product List Section */}
      <div className="lg:col-span-2 flex flex-col space-y-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-grow relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by part name, SKU, or model..." 
              className="w-full pl-12 pr-4 py-4 bg-white border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-accent font-medium text-sm"
            />
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-4 bg-white rounded-2xl shadow-sm flex items-center font-bold text-sm text-gray-600 hover:text-primary transition-colors">
              <Filter className="w-4 h-4 mr-2" />
              Tires
            </button>
            <button className="px-6 py-4 bg-white rounded-2xl shadow-sm flex items-center font-bold text-sm text-gray-600 hover:text-primary transition-colors">
              Engine
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm flex-grow overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-100 grid grid-cols-10 text-[10px] font-black uppercase text-gray-400 tracking-widest">
            <div className="col-span-1 text-center font-bold">#</div>
            <div className="col-span-4 font-bold">Product Details</div>
            <div className="col-span-2 text-right font-bold">Price</div>
            <div className="col-span-1 text-center font-bold">Stock</div>
            <div className="col-span-2 text-right px-4 font-bold">Action</div>
          </div>
          <div className="flex-grow overflow-y-auto">
            {[
              { id: '1', name: 'Shell Helix Ultra 5W-40', cat: 'FLL (Fluid)', price: 'P1,250', stock: 24 },
              { id: '2', name: 'Motolite Gold NS40', cat: 'BAT (Battery)', price: 'P4,800', stock: 12 },
              { id: '3', name: 'Brake Pads Front (NIBK)', cat: 'BRK (Brake)', price: 'P2,100', stock: 8 },
              { id: '4', name: 'Spark Plug Platinum (NGK)', cat: 'ENG (Engine)', price: 'P450', stock: 45 },
              { id: '5', name: 'Wiper Blade 24"', cat: 'ACC (Accessory)', price: 'P650', stock: 18 },
              { id: '6', name: 'Oil Filter (Toyota)', cat: 'ENG (Engine)', price: 'P550', stock: 32 },
            ].map((p, i) => (
              <div key={p.id} className="p-6 grid grid-cols-10 items-center border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <div className="col-span-1 text-center font-bold text-gray-300">{i+1}</div>
                <div className="col-span-4">
                  <div className="font-extrabold text-sm">{p.name}</div>
                  <div className="text-[10px] font-bold text-accent uppercase tracking-tight">{p.cat}</div>
                </div>
                <div className="col-span-2 text-right font-black text-primary">{p.price}</div>
                <div className="col-span-1 text-center">
                  <span className={`text-[11px] font-black ${p.stock < 10 ? 'text-red-500' : 'text-emerald-500'}`}>
                    {p.stock}
                  </span>
                </div>
                <div className="col-span-2 flex justify-end px-4">
                  <button className="p-2 bg-primary text-white rounded-xl hover:bg-accent transition-all">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Billing Summary Section */}
      <div className="content-box h-full border-2 border-primary/5">
        <div className="flex items-center gap-3 mb-8">
           <div className="p-3 bg-primary rounded-2xl">
             <ShoppingCart className="w-6 h-6 text-white" />
           </div>
           <div>
             <h2 className="text-xl font-black tracking-tight uppercase">Billing Summary</h2>
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Transaction #4582</span>
           </div>
        </div>

        <div className="flex-grow space-y-4 overflow-y-auto mb-8">
          <div className="flex justify-between items-center p-4 bg-bg rounded-2xl border border-dashed border-gray-200">
             <div>
               <div className="font-bold text-sm">Labor Fee</div>
               <div className="text-[10px] font-bold text-gray-400 uppercase">General Checkup</div>
             </div>
             <div className="font-black">P1,200.00</div>
          </div>
          <div className="text-center py-12 text-gray-300">
             <Package className="w-12 h-12 mx-auto mb-3 opacity-20" />
             <p className="text-xs font-bold uppercase tracking-wider">No parts added yet</p>
          </div>
        </div>

        <div className="space-y-6 pt-8 border-t-2 border-gray-100">
          <div className="space-y-3">
            <div className="flex justify-between text-sm font-bold text-gray-500">
              <span>Labor Subtotal</span>
              <span>P1,200.00</span>
            </div>
            <div className="flex justify-between text-sm font-bold text-gray-500">
              <span>Parts Subtotal</span>
              <span>P0.00</span>
            </div>
            <div className="flex justify-between pt-3 border-t border-gray-100">
              <span className="text-lg font-black uppercase text-primary">Total</span>
              <span className="text-2xl font-black text-accent tracking-tighter">₱1,200.00</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 py-4 px-4 bg-bg text-primary rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-gray-200 transition-all"
            >
              <Printer className="w-4 h-4" />
              Receipt
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-2 py-4 px-4 bg-accent text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-accent/20 hover:bg-orange-600 transition-all"
            >
              Pay Now
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderJobOrders = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-primary tracking-tighter uppercase">Job Order Management</h1>
          <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Ongoing Repairs & Service Requests</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all">
          <Plus className="w-5 h-5" />
          Create New Job
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {[
          { title: 'Pending Received', count: 5, color: 'bg-amber-500', items: [
            { customer: 'Juan Dela Cruz', car: 'Toyota Vios (ABC-123)', service: 'Oil Change', tech: 'Unassigned', time: '12m ago' }
          ]},
          { title: 'Ongoing Repair', count: 12, color: 'bg-accent', items: [
            { customer: 'Maria Santos', car: 'Honda Civic (XYZ-789)', service: 'Brake Pads', tech: 'Jun', time: '1h active' },
            { customer: 'Alex Reyes', car: 'Isuzu D-Max (WER-456)', service: 'Engine Repair', tech: 'Lando', time: '3h active' }
          ]},
          { title: 'Completed', count: 8, color: 'bg-emerald-500', items: [
            { customer: 'Santi Go', car: 'Ford Raptor (JKL-091)', service: 'Full Diagnostics', tech: 'Rony', time: 'Ready' }
          ]},
        ].map((col, i) => (
          <div key={i} className="flex flex-col space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <div className={`w-3 h-3 rounded-full ${col.color}`} />
                 <h3 className="font-black uppercase tracking-tight text-primary">{col.title}</h3>
              </div>
              <span className="bg-white px-3 py-1 rounded-full text-[10px] font-black shadow-sm">{col.count}</span>
            </div>
            <div className="space-y-4">
              {col.items.map((item, j) => (
                <motion.div 
                  key={j}
                  whileHover={{ y: -4 }}
                  className="bg-white p-5 rounded-2xl shadow-sm border-l-4 border-primary hover:shadow-xl transition-all cursor-move"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] font-black bg-gray-100 px-2 py-1 rounded uppercase">{item.car.split(' ')[0]}</span>
                    <span className="text-[10px] font-bold text-gray-400 flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {item.time}
                    </span>
                  </div>
                  <div className="font-black text-sm text-primary mb-1">{item.customer}</div>
                  <div className="text-xs font-bold text-gray-400 mb-4">{item.service}</div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-2">
                       <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[10px] font-black text-white">
                         {item.tech[0]}
                       </div>
                       <span className="text-[10px] font-black uppercase text-gray-500">{item.tech}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCustomerView = () => {
    if (showSlip) {
      return (
        <div className="flex flex-col items-center justify-center py-12 animate-in zoom-in-95 duration-500">
          <div className="w-full max-w-sm bg-white p-8 rounded-[40px] shadow-2xl border-t-8 border-accent text-center space-y-6">
            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
              <Printer className="w-10 h-10 text-accent" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-primary uppercase tracking-tight">Queue Slip Generated</h2>
              <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-1">Please wait for your number</p>
            </div>
            
            <div className="py-8 bg-bg rounded-3xl border-2 border-dashed border-gray-200">
              <div className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Queue Number</div>
              <div className="text-6xl font-black text-primary tracking-tighter">JO-742</div>
            </div>

            <div className="text-left space-y-3 px-2">
              <div className="flex justify-between text-sm">
                <span className="font-bold text-gray-400">Service:</span>
                <span className="font-black text-primary uppercase">{requestedService}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="font-bold text-gray-400">Position:</span>
                <span className="font-black text-primary">3rd in line</span>
              </div>
            </div>

            <button 
              onClick={() => { setShowSlip(false); setRequestedService(null); }}
              className="w-full py-4 bg-primary text-white rounded-2xl font-black text-xs uppercase tracking-widest"
            >
              Done
            </button>
          </div>
        </div>
      );
    }

    if (currentView === 'inventory') {
      return (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black text-primary tracking-tighter uppercase">Available Parts</h1>
            <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Browse our genuine quality stocks</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Motolite Gold', price: 'P4,800', cat: 'Battery' },
              { name: 'Shell Helix 5W-40', price: 'P1,250', cat: 'Oil' },
              { name: 'Brake Pads (NIBK)', price: 'P2,100', cat: 'Brakes' },
              { name: 'NGK Spark Plugs', price: 'P450', cat: 'Engine' },
              { name: 'Wiper Blade 24"', price: 'P650', cat: 'Acc' },
              { name: 'Oil Filter (Toyota)', price: 'P550', cat: 'Oil' },
            ].map((p, i) => (
              <motion.div 
                key={i} 
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center space-y-4"
              >
                <div className="w-16 h-16 bg-bg rounded-2xl flex items-center justify-center">
                  <Package className="w-8 h-8 text-primary/20" />
                </div>
                <div>
                  <div className="font-black text-lg text-primary">{p.name}</div>
                  <div className="text-[10px] font-black text-accent uppercase tracking-widest">{p.cat}</div>
                </div>
                <div className="text-xl font-black text-primary">{p.price}</div>
                <button className="w-full py-3 bg-bg text-primary rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-100">
                  View Details
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center justify-center space-y-8 animate-in slide-in-from-bottom-4 duration-500">
        <div className="text-center">
          <h1 className="text-3xl font-black text-primary tracking-tighter uppercase">Request Service</h1>
          <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Select a service for your vehicle</p>
        </div>

        {/* Phone Mockup Screen */}
        <div className="w-full max-w-[360px] bg-white p-6 rounded-[40px] shadow-2xl border-4 border-primary/5 min-h-[500px] flex flex-col">
          <div className="flex justify-between items-center mb-8 px-2">
            <div className="text-xs font-black text-gray-400">9:41 AM</div>
            <div className="flex gap-1">
               <div className="w-4 h-4 bg-primary/10 rounded-full" />
               <div className="w-4 h-4 bg-primary/10 rounded-full" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 flex-grow content-start">
            {[
              'Oil Change',
              'Brake Repair',
              'Mechanical Check',
              'Tune Up',
              'Engine Repair',
              'Electrical'
            ].map((service) => (
              <button
                key={service}
                onClick={() => setRequestedService(service)}
                className={`flex flex-col items-center justify-center p-4 rounded-3xl transition-all h-28 border-2 ${
                  requestedService === service 
                    ? 'bg-accent border-accent text-white shadow-lg shadow-accent/20' 
                    : 'bg-bg border-transparent text-primary hover:border-accent/30'
                }`}
              >
                <div className={`p-3 rounded-2xl mb-2 ${requestedService === service ? 'bg-white/20' : 'bg-white'}`}>
                  {service === 'Oil Change' && <TrendingUp className="w-5 h-5" />}
                  {service === 'Brake Repair' && <AlertCircle className="w-5 h-5" />}
                  {service === 'Mechanical Check' && <ClipboardList className="w-5 h-5" />}
                  {service === 'Tune Up' && <TrendingDown className="w-5 h-5" />}
                  {service === 'Engine Repair' && <Car className="w-5 h-5" />}
                  {service === 'Electrical' && <BarChart3 className="w-5 h-5" />}
                </div>
                <span className="text-[10px] font-black uppercase tracking-tight leading-none text-center">
                  {service}
                </span>
              </button>
            ))}
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            disabled={!requestedService}
            onClick={() => setShowSlip(true)}
            className={`mt-4 w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
              requestedService 
                ? 'bg-primary text-white shadow-xl shadow-primary/20' 
                : 'bg-bg text-gray-300'
            }`}
          >
            Generate Job Request
          </motion.button>
        </div>
      </div>
    );
  };

  const renderInventory = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-primary tracking-tighter uppercase">Inventory Inventory</h1>
          <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Stock Control & Parts Management</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 bg-white text-primary px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest border-2 border-primary/5 shadow-sm hover:bg-gray-50 transition-all">
            <Plus className="w-4 h-4" />
            Update Stock
          </button>
          <button className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all">
            <Plus className="w-5 h-5" />
            Add Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="stat-card border-l-4 border-amber-500">
          <div className="text-[10px] font-black text-amber-500 uppercase tracking-widest">Low Stock Items</div>
          <div className="text-3xl font-black text-primary mt-2">04</div>
        </div>
        <div className="stat-card border-l-4 border-emerald-500">
          <div className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Available Products</div>
          <div className="text-3xl font-black text-primary mt-2">1,240</div>
        </div>
        <div className="stat-card border-l-4 border-primary">
          <div className="text-[10px] font-black text-primary uppercase tracking-widest">Total Inventory Value</div>
          <div className="text-3xl font-black text-primary mt-2">P1.2M</div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
           <div className="relative w-full max-w-md">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
             <input type="text" placeholder="Filter inventory..." className="w-full pl-10 pr-4 py-2 bg-bg rounded-xl border-none focus:ring-1 focus:ring-accent text-sm" />
           </div>
           <div className="flex gap-4">
             <button className="p-2 hover:bg-bg rounded-lg transition-colors"><Filter className="w-5 h-5 text-gray-400" /></button>
           </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-50 text-[10px] font-black uppercase text-gray-400 tracking-widest">
                <th className="p-6">Product Name</th>
                <th className="p-6">Category</th>
                <th className="p-6">Stock</th>
                <th className="p-6">Price</th>
                <th className="p-6">Status</th>
                <th className="p-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Motolite Gold', cat: 'Battery', stock: 12, price: 'P4,800', status: 'In Stock' },
                { name: 'Shell Helix Ultra', cat: 'Oil', stock: 24, price: 'P1,250', status: 'In Stock' },
                { name: 'Brake Pads Front', cat: 'Brakes', stock: 4, price: 'P2,100', status: 'Low Stock' },
                { name: 'NGK Spark Plugs', cat: 'Engine', stock: 45, price: 'P450', status: 'In Stock' },
                { name: 'Gear Oil 1L', cat: 'Fluid', stock: 0, price: 'P350', status: 'Out of Stock' },
              ].map((p, i) => (
                <tr key={i} className="border-b border-gray-50 hover:bg-bg/50 transition-colors">
                  <td className="p-6 font-bold text-sm text-primary">{p.name}</td>
                  <td className="p-6 text-xs font-bold text-gray-500 uppercase">{p.cat}</td>
                  <td className="p-6 text-sm font-black text-primary">{p.stock}</td>
                  <td className="p-6 text-sm font-black text-primary">{p.price}</td>
                  <td className="p-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                      p.status === 'In Stock' ? 'bg-emerald-100 text-emerald-700' :
                      p.status === 'Low Stock' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="p-6 text-right">
                    <button className="text-accent font-black text-xs uppercase tracking-widest hover:underline">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full overflow-hidden bg-bg">
      {/* Sidebar */}
      <aside className="w-[240px] bg-primary h-full flex flex-col text-white shrink-0 shadow-2xl z-50">
        <div className="p-10 pb-12 flex flex-col items-center">
          <div className="w-16 h-16 bg-accent rounded-3xl flex items-center justify-center mb-6 shadow-2xl rotate-3 shadow-accent/30 group hover:rotate-0 transition-transform cursor-pointer">
            <Car className="w-10 h-10 text-white" />
          </div>
          <div className="text-xl font-black tracking-[-1px] uppercase text-center leading-none">
            Juvel<br/><span className="text-accent">Auto</span>
          </div>
        </div>
        
        <nav className="flex-grow overflow-y-auto px-4 space-y-1">
          {userRole === 'Administrator' ? (
            [
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'pos', label: 'Point of Sale', icon: ShoppingCart },
              { id: 'job-orders', label: 'Job Orders', icon: ClipboardList },
              { id: 'inventory', label: 'Inventory', icon: Package },
              { id: 'customers', label: 'Customers', icon: Users },
              { id: 'history', label: 'Job History', icon: History },
              { id: 'reports', label: 'Reports', icon: BarChart3 },
              { id: 'users', label: 'Users', icon: UserCircle },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as View)}
                className={`w-full text-left rounded-2xl ${currentView === item.id ? 'nav-item active' : 'nav-item'}`}
              >
                <item.icon className={`w-5 h-5 mr-4 ${currentView === item.id ? 'text-white' : 'text-white/40'}`} />
                <span className="uppercase tracking-widest text-[11px] font-black">{item.label}</span>
              </button>
            ))
          ) : (
            [
              { id: 'job-orders', label: 'Service Request', icon: ClipboardList },
              { id: 'inventory', label: 'Browse Parts', icon: Package },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as View)}
                className={`w-full text-left rounded-2xl ${currentView === item.id ? 'nav-item active' : 'nav-item'}`}
              >
                <item.icon className={`w-5 h-5 mr-4 ${currentView === item.id ? 'text-white' : 'text-white/40'}`} />
                <span className="uppercase tracking-widest text-[11px] font-black">{item.label}</span>
              </button>
            ))
          )}
        </nav>

        <div className="mt-auto p-8">
          <button 
            onClick={() => setIsAuthenticated(false)}
            className="w-full flex items-center justify-center gap-3 py-4 bg-white/5 rounded-2xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all font-black text-[11px] uppercase tracking-widest"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col min-w-0 overflow-hidden">
        <header className="h-[90px] bg-white px-10 flex items-center justify-between border-b border-gray-100 shrink-0 z-40">
          <div className="header-title">
            <h1 className="text-2xl font-black uppercase tracking-tighter text-primary">
              {currentView.replace('-', ' ')}
            </h1>
          </div>
          <div className="flex items-center gap-10">
            <div className="hidden md:flex flex-col text-right">
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] leading-none mb-1">
                May 08, 2026
              </div>
              <div className="text-xs font-black uppercase text-primary flex items-center justify-end">
                <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2" />
                {userRole}
              </div>
            </div>
            <div className="w-12 h-12 bg-bg rounded-2xl flex items-center justify-center p-2 cursor-pointer hover:bg-gray-100 transition-colors">
               <UserCircle className="w-full h-full text-primary/20" />
            </div>
          </div>
        </header>

        <div className="flex-grow overflow-y-auto p-10 bg-bg">
          <AnimatePresence mode="wait">
            {userRole === 'Administrator' ? (
              <>
                {currentView === 'dashboard' && renderDashboard()}
                {currentView === 'pos' && renderPOS()}
                {currentView === 'job-orders' && renderJobOrders()}
                {currentView === 'inventory' && renderInventory()}
                {(currentView !== 'dashboard' && currentView !== 'pos' && currentView !== 'job-orders' && currentView !== 'inventory') && (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                    <div className="p-8 bg-primary/5 rounded-full">
                      <Package className="w-16 h-16 text-primary/20" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black uppercase tracking-tight text-primary">{currentView.replace('-', ' ')} Screen</h2>
                      <p className="text-gray-400 font-bold max-w-sm">This module is part of the next development phase of the Juvel Auto management system.</p>
                    </div>
                  </div>
                )}
              </>
            ) : (
              renderCustomerView()
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
