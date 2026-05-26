/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ArrowLeftRight, 
  History, 
  Settings, 
  AlertCircle,
  Plus,
  ArrowUpCircle,
  ArrowDownCircle,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Truck,
  Building2,
  UserCircle,
  Users,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  MoreVertical,
  Bell,
  X,
  Download,
  Calendar,
  LayoutGrid,
  List,
  BarChart3,
  Repeat,
  Boxes,
  Activity,
  ArrowUpDown,
  ShoppingBag,
  Wrench,
  Battery,
  Settings2,
  Bike,
  TrendingUp,
  DollarSign,
  Printer,
  ClipboardList,
  Image,
  Globe,
  ImagePlus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line
} from 'recharts';

// Shared ID generator to prevent duplicate keys
const generateId = (prefix: string) => `${prefix}${Date.now()}-${Math.floor(Math.random() * 1000000)}`;

import { 
  UserRole, 
  EbikeModel, 
  EbikeCategory,
  InventoryItem, 
  UnitRequest, 
  Transaction,
  RequestStatus,
  BranchLocation,
  AppNotification,
  Application
} from './types.ts';

// Initial Mock Data
const MODELS: EbikeModel[] = [
  { 
    id: 'M1', 
    name: 'Fidelo Classic 350W', 
    category: 'Electric Scooter', 
    price: 18500, 
    specifications: '350W Motor, 48V Battery',
    description: 'E-Bike - Electric Scooter',
    imageIcon: 'scooter-red'
  },
  { 
    id: 'M2', 
    name: 'Fidelo Turbo 500W', 
    category: 'High Power', 
    price: 24500, 
    specifications: '500W Motor, High Velocity',
    description: 'E-Bike - High Power',
    imageIcon: 'scooter-blue'
  },
  { 
    id: 'M3', 
    name: 'Fidelo Lite 250W', 
    category: 'City Rider', 
    price: 14999, 
    specifications: '250W Motor, Lightweight',
    description: 'E-Bike - City Rider',
    imageIcon: 'bike-purple'
  },
  { 
    id: 'M4', 
    name: 'Fidelo Pro 750W', 
    category: 'Premium', 
    price: 32000, 
    specifications: '750W Motor, Premium Finish',
    description: 'E-Bike - Premium',
    imageIcon: 'scooter-green'
  },
  { 
    id: 'S1', 
    name: 'Lithium Battery Pack 48V', 
    category: 'Battery', 
    price: 3200, 
    specifications: 'High Capacity Lithium',
    description: 'Spare Part - Battery',
    imageIcon: 'battery'
  },
  { 
    id: 'S2', 
    name: 'Front Fork Assembly', 
    category: 'Frame', 
    price: 1800, 
    specifications: 'Durable Alloy Steel',
    description: 'Spare Part - Frame',
    imageIcon: 'gear'
  },
  { 
    id: 'S3', 
    name: 'Brake Pad Set', 
    category: 'Brakes', 
    price: 450, 
    specifications: 'High Friction Compound',
    description: 'Spare Part - Brakes',
    imageIcon: 'wrench'
  },
  { 
    id: 'M5', 
    name: 'Fidelo Cargo 500W', 
    category: 'Cargo', 
    price: 28000, 
    specifications: '500W, Heavy Load Capacity',
    description: 'E-Bike - Cargo',
    imageIcon: 'scooter-yellow'
  },
];

const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 'I1', modelId: 'M1', branch: 'Bulan', quantity: 8, lowStockThreshold: 5 },
  { id: 'I1b', modelId: 'M1', branch: 'Naga Warehouse', quantity: 6, lowStockThreshold: 5 },
  { id: 'I2', modelId: 'M2', branch: 'Bulan', quantity: 9, lowStockThreshold: 5 },
  { id: 'I3', modelId: 'M3', branch: 'Burabod', quantity: 2, lowStockThreshold: 5 },
  { id: 'I4', modelId: 'M4', branch: 'Burabod', quantity: 6, lowStockThreshold: 5 },
  { id: 'I5', modelId: 'S1', branch: 'Naga Warehouse', quantity: 0, lowStockThreshold: 10 },
  { id: 'I6', modelId: 'S2', branch: 'Naga Warehouse', quantity: 22, lowStockThreshold: 5 },
  { id: 'I7', modelId: 'S3', branch: 'Bulan', quantity: 3, lowStockThreshold: 5 },
  { id: 'I8', modelId: 'M5', branch: 'Naga Warehouse', quantity: 4, lowStockThreshold: 5 },
];

const INITIAL_REQUESTS: UnitRequest[] = [
  { id: 'R1', requestingBranch: 'Bulan', targetBranch: 'Naga Warehouse', modelId: 'M2', quantity: 3, status: 'Pending', dateRequested: '2024-04-18', reason: 'Customer pre-order' },
  { id: 'R2', requestingBranch: 'Burabod', targetBranch: 'Bulan', modelId: 'M1', quantity: 2, status: 'In-Transit', dateRequested: '2024-04-19', reason: 'Low stock in Burabod' },
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 'T1', type: 'Stock-In', modelId: 'M1', branch: 'Bulan', quantity: 10, date: '2024-04-15', user: 'owner@fidelostores.com', role: 'Owner / Admin' },
  { id: 'T2', type: 'Stock-Out', modelId: 'M2', branch: 'Burabod', quantity: 2, date: '2024-04-16', user: 'burabod@fidelostores.com', role: 'Branch Manager (Burabod)' },
  { id: 'T3', type: 'Unit Request', modelId: 'M3', branch: 'Bulan', quantity: 5, date: '2024-04-17', user: 'bulan@fidelostores.com', role: 'Branch Manager (Bulan)' },
  { id: 'T4', type: 'Stock-In', modelId: 'S1', branch: 'Naga Warehouse', quantity: 50, date: '2024-04-18', user: 'naga@fidelostores.com', role: 'Warehouse Manager (Naga)' },
  { id: 'T5', type: 'Stock-Out', modelId: 'M1', branch: 'Bulan', quantity: 1, date: '2024-04-19', user: 'bulan@fidelostores.com', role: 'Branch Manager (Bulan)' },
];

const CREDENTIALS = {
  OWNER: { email: 'owner@fidelostores.com', password: 'admin123', role: 'Owner / Admin' as UserRole },
  STAFF_BULAN: { email: 'bulan@fidelostores.com', password: 'bulan2026', role: 'Branch Manager (Bulan)' as UserRole },
  STAFF_BURABOD: { email: 'burabod@fidelostores.com', password: 'burabod2026', role: 'Branch Manager (Burabod)' as UserRole },
  WAREHOUSE_NAGA: { email: 'naga@fidelostores.com', password: 'naga2026', role: 'Warehouse Manager (Naga)' as UserRole },
  CUSTOMER: { email: 'customer@fidelo.com', password: 'customer2026', role: 'Customer' as UserRole },
};

function FideloLogo({ size = 40, className = "" }: { size?: number, className?: string }) {
  const width = size;
  const height = size * 1.15;
  const shieldD = "M 50 6 H 71 L 86.5 21 C 85.5 32, 83.5 43, 83.5 56 C 83.5 64, 86.5 70, 86.5 78 C 86.5 87, 72 103, 50 111 C 28 103, 13.5 87, 13.5 78 C 13.5 70, 16.5 64, 16.5 56 C 16.5 43, 14.5 32, 13.5 21 L 29 6 Z";

  return (
    <svg 
      width={width}
      height={height}
      viewBox="0 0 100 115"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <clipPath id="shield-clip">
          <path d={shieldD} />
        </clipPath>
      </defs>

      {/* Base background - filled with dark black/slate */}
      <path d={shieldD} fill="#1e2023" />

      {/* Clip Quadrants Inside the Shield Area */}
      <g clipPath="url(#shield-clip)">
        {/* TOP LEFT QUADRANT (Orange, containing "F") */}
        <rect x="0" y="6" width="50" height="50" fill="#f05a28" />
        <text 
          x="31" 
          y="45" 
          fill="white" 
          fontFamily="Inter, system-ui, sans-serif" 
          fontWeight="900" 
          fontSize="38" 
          textAnchor="middle"
        >
          F
        </text>

        {/* TOP RIGHT QUADRANT (Checkerboard, 4x4 squares starting with black) */}
        <g>
          {/* Base white background */}
          <rect x="50" y="6" width="50" height="50" fill="#ffffff" />
          
          {/* Alternating Black Squares */}
          {/* Row 0 */}
          <rect x="50" y="6" width="12.5" height="12.5" fill="#1e2023" />
          <rect x="75" y="6" width="12.5" height="12.5" fill="#1e2023" />
          {/* Row 1 */}
          <rect x="62.5" y="18.5" width="12.5" height="12.5" fill="#1e2023" />
          <rect x="87.5" y="18.5" width="12.5" height="12.5" fill="#1e2023" />
          {/* Row 2 */}
          <rect x="50" y="31" width="12.5" height="12.5" fill="#1e2023" />
          <rect x="75" y="31" width="12.5" height="12.5" fill="#1e2023" />
          {/* Row 3 */}
          <rect x="62.5" y="43.5" width="12.5" height="12.5" fill="#1e2023" />
          <rect x="87.5" y="43.5" width="12.5" height="12.5" fill="#1e2023" />
        </g>

        {/* BOTTOM LEFT QUADRANT (5 alternating black-white horizontal stripes) */}
        <g>
          {/* Base black background */}
          <rect x="0" y="56" width="50" height="55" fill="#1e2023" />
          
          {/* White Stripe 1 */}
          <rect x="0" y="67" width="50" height="11" fill="#ffffff" />
          
          {/* White Stripe 2 */}
          <rect x="0" y="89" width="50" height="11" fill="#ffffff" />
        </g>

        {/* BOTTOM RIGHT QUADRANT (Orange, containing "D") */}
        <rect x="50" y="56" width="50" height="55" fill="#f05a28" />
        <text 
          x="67.5" 
          y="91" 
          fill="white" 
          fontFamily="Inter, system-ui, sans-serif" 
          fontWeight="900" 
          fontSize="38" 
          textAnchor="middle"
        >
          D
        </text>

        {/* Divider lines between quadrants */}
        <line x1="50" y1="6" x2="50" y2="111" stroke="#1e2023" strokeWidth="2.5" />
        <line x1="0" y1="56" x2="100" y2="56" stroke="#1e2023" strokeWidth="2.5" />
      </g>

      {/* Perfect multilayer borders outside the clip group to form a clean, uniform frame */}
      {/* 1. Outer Black Border (thick, outer edge) */}
      <path 
        d={shieldD} 
        fill="none" 
        stroke="#1e2023" 
        strokeWidth="8" 
        strokeLinejoin="round" 
      />

      {/* 2. Middle White Border (crisp white channel) */}
      <path 
        d={shieldD} 
        fill="none" 
        stroke="#ffffff" 
        strokeWidth="3.6" 
        strokeLinejoin="round" 
      />

      {/* 3. Inner Black Border (thin inner neat edge) */}
      <path 
        d={shieldD} 
        fill="none" 
        stroke="#1e2023" 
        strokeWidth="1.2" 
        strokeLinejoin="round" 
      />
    </svg>
  );
}

function getProductStockTrend(productId: string, currentStock: number) {
  const trendData = [];
  let simulatedStock = currentStock;

  // Simple deterministic seed based on product ID
  let seed = 0;
  for (let i = 0; i < productId.length; i++) {
    seed += productId.charCodeAt(i);
  }

  // Generate 30 days backwards
  for (let d = 29; d >= 0; d--) {
    const date = new Date();
    date.setDate(date.getDate() - d);
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    
    // Deterministic pseudo-random variation based on seed and day index
    const rand = Math.sin(seed + d) * 10000;
    const absRand = Math.abs(rand - Math.floor(rand));
    
    // Simulate stock movements
    let change = 0;
    if (absRand < 0.25) {
      // Inward transfer or restock (reversed in backward calculation)
      change = Math.floor(absRand * 8) + 2;
    } else if (absRand > 0.75) {
      // Sales or orders (reversed in backward calculation)
      change = -(Math.floor((absRand - 0.75) * 6) + 1);
    }

    simulatedStock = Math.max(0, simulatedStock - change);

    trendData.push({
      date: dateStr,
      stock: simulatedStock
    });
  }
  
  // Align modern value on final day with live currentStock
  if (trendData.length > 0) {
    trendData[trendData.length - 1].stock = currentStock;
  }
  
  return trendData;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [role, setRole] = useState<UserRole>('Owner / Admin');
  const [view, setView] = useState<'dashboard' | 'inventory' | 'requests' | 'history' | 'products' | 'users' | 'reports' | 'landing-page'>('dashboard');
  
  // Landing Page customizable settings
  const [landingSettings, setLandingSettings] = useState(() => {
    const saved = localStorage.getItem('fidelo_landing_settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // use default below
      }
    }
    return {
      title1: 'Premium E-Bikes,',
      title2: 'for everyone.',
      description: 'Explore the latest Fidelo E-Bikes and parts. Your journey to sustainable mobility starts here.',
      imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800',
      bullets: [
        'Wide range of premium E-Bikes and Scooters',
        'High-quality spare parts and accessories',
        'Locate our store branches in Sorsogon & Naga',
        'Exclusive customer deals and promotions'
      ]
    };
  });

  const handleUpdateLandingSettings = (updated: typeof landingSettings) => {
    setLandingSettings(updated);
    localStorage.setItem('fidelo_landing_settings', JSON.stringify(updated));
  };

  const [models, setModels] = useState<EbikeModel[]>(MODELS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [requests, setRequests] = useState<UnitRequest[]>(INITIAL_REQUESTS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [adminPerspective, setAdminPerspective] = useState<BranchLocation | 'All'>('All');
  
  // Product View Filters
  const [productSearch, setProductSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | EbikeCategory>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'In Stock' | 'Low Stock' | 'Out of Stock'>('All');
  const [productViewMode, setProductViewMode] = useState<'grid' | 'list'>('grid');

  // Transaction Filters
  const [transactionTypeFilter, setTransactionTypeFilter] = useState<'All' | 'Stock-In' | 'Stock-Out' | 'Unit Request'>('All');
  const [transactionRoleFilter, setTransactionRoleFilter] = useState<'All' | UserRole>('All');
  const [transactionDateStart, setTransactionDateStart] = useState('');
  const [transactionDateEnd, setTransactionDateEnd] = useState('');
  
  // Login State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [activeLoginTab, setActiveLoginTab] = useState<'Customer'>('Customer');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [posPeriod, setPosPeriod] = useState<'Day' | 'Week' | 'Month' | 'Year'>('Day');

  // Functional State for Modals
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [isStockModalOpen, setIsStockModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [requestFilter, setRequestFilter] = useState<'incoming' | 'outgoing'>('incoming');
  const [confirmingReceiptId, setConfirmingReceiptId] = useState<string | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<EbikeModel | null>(null);
  const [productFormData, setProductFormData] = useState<Partial<EbikeModel>>({});

  // Application flow states
  const [applications, setApplications] = useState<Application[]>([]);
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [selectedModelForBuy, setSelectedModelForBuy] = useState<EbikeModel | null>(null);
  const [lastSubmittedApplication, setLastSubmittedApplication] = useState<Application | null>(null);
  const [applicationFormData, setApplicationFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
  });

  const addNotification = (title: string, message: string, type: AppNotification['type'] = 'info', targetRole?: UserRole, targetBranch?: string) => {
    const newNotif: AppNotification = {
      id: generateId('N'),
      title,
      message,
      type,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      targetRole,
      targetBranch
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const [newRequestData, setNewRequestData] = useState({
    modelId: 'M1',
    quantity: 1,
    targetBranch: 'Naga Warehouse' as BranchLocation,
    reason: ''
  });

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Determine current location context based on role
  const currentLocation = useMemo((): BranchLocation | 'All' => {
    if (role === 'Branch Manager (Bulan)') return 'Bulan';
    if (role === 'Branch Manager (Burabod)') return 'Burabod';
    if (role === 'Warehouse Manager (Naga)') return 'Naga Warehouse';
    return adminPerspective;
  }, [role, adminPerspective]);

  // Notifications for low stock
  const lowStockItems = useMemo(() => 
    inventory.filter(item => {
      const isLow = item.quantity <= item.lowStockThreshold;
      return isLow; // Return globally low items here, let consumers filter if needed
    }),
  [inventory]);

  const filteredInventory = useMemo(() => {
    return inventory.filter(item => {
      const model = models.find(m => m.id === item.modelId);
      const matchesSearch = (
        model?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.branch.toLowerCase().includes(searchQuery.toLowerCase())
      );
      
      // For Staff roles, we allow viewing all inventory so they can see target branches to request from.
      // Admin still uses the Perspective switcher to narrow down if desired.
      if (view === 'inventory') {
        if (role === 'Owner / Admin' && currentLocation !== 'All') {
          return matchesSearch && item.branch === currentLocation;
        }
        return matchesSearch;
      }

      if (currentLocation === 'All') return matchesSearch;
      return matchesSearch && item.branch === currentLocation;
    });
  }, [inventory, searchQuery, currentLocation, view, role]);

  const filteredNotifications = useMemo(() => {
    return notifications.filter(n => {
      if (!n.targetRole && !n.targetBranch) return true;
      if (role === 'Owner / Admin') return true;
      const roleMatch = n.targetRole === role;
      const branchMatch = n.targetBranch === currentLocation;
      return roleMatch || branchMatch;
    });
  }, [notifications, role, currentLocation]);

  const clearNotifications = () => {
    setNotifications([]);
    setIsNotificationOpen(false);
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchesType = transactionTypeFilter === 'All' || t.type === transactionTypeFilter;
      const matchesRole = transactionRoleFilter === 'All' || t.role === transactionRoleFilter;
      
      const date = new Date(t.date);
      const start = transactionDateStart ? new Date(transactionDateStart) : null;
      const end = transactionDateEnd ? new Date(transactionDateEnd) : null;
      
      const matchesDateStart = !start || date >= start;
      const matchesDateEnd = !end || date <= end;
      
      return matchesType && matchesRole && matchesDateStart && matchesDateEnd;
    });
  }, [transactions, transactionTypeFilter, transactionRoleFilter, transactionDateStart, transactionDateEnd]);

  const stats = useMemo(() => {
    const branchInventory = currentLocation === 'All' 
      ? inventory 
      : inventory.filter(i => i.branch === currentLocation);

    const branchLowStock = lowStockItems.filter(i => 
      currentLocation === 'All' || i.branch === currentLocation
    );

    return {
      totalUnits: branchInventory.reduce((acc, curr) => acc + curr.quantity, 0),
      activeRequests: requests.filter(r => {
        const isActive = r.status !== 'Received' && r.status !== 'Rejected';
        if (currentLocation === 'All') return isActive;
        return isActive && (r.requestingBranch === currentLocation || r.targetBranch === currentLocation);
      }).length,
      criticalLevels: branchLowStock.length,
      branchesCount: 3
    };
  }, [inventory, requests, lowStockItems, currentLocation]);

  const dashboardActivity = useMemo(() => {
    if (currentLocation === 'All') return transactions.slice(0, 5);
    return transactions.filter(t => t.branch === currentLocation).slice(0, 5);
  }, [transactions, currentLocation]);

  const productStats = useMemo(() => {
    const totalProducts = models.length;
    const ebikesCount = models.filter(m => !['Battery', 'Frame', 'Brakes'].includes(m.category)).length;
    const partsCount = models.filter(m => ['Battery', 'Frame', 'Brakes'].includes(m.category)).length;
    
    const lowItems = models.filter(m => {
       const mInventory = inventory.filter(i => i.modelId === m.id);
       const totalStock = mInventory.reduce((sum, i) => sum + i.quantity, 0);
       const isLow = mInventory.some(i => i.quantity > 0 && i.quantity <= i.lowStockThreshold);
       return isLow || totalStock === 0;
    });
    
    return { totalProducts, ebikesCount, partsCount, lowStockCount: lowItems.length, lowItems };
  }, [inventory, models]);

  const posChartData = useMemo(() => {
    // Mock data generation based on period
    if (posPeriod === 'Day') {
      return [
        { name: 'Mon', sales: 42000, units: 3 },
        { name: 'Tue', sales: 38000, units: 2 },
        { name: 'Wed', sales: 55000, units: 4 },
        { name: 'Thu', sales: 29000, units: 2 },
        { name: 'Fri', sales: 82000, units: 6 },
        { name: 'Sat', sales: 95000, units: 7 },
        { name: 'Sun', sales: 62000, units: 5 },
      ];
    }
    if (posPeriod === 'Week') {
      return [
        { name: 'Week 1', sales: 240000, units: 18 },
        { name: 'Week 2', sales: 180000, units: 12 },
        { name: 'Week 3', sales: 320000, units: 22 },
        { name: 'Week 4', sales: 295000, units: 19 },
      ];
    }
    if (posPeriod === 'Month') {
      return [
        { name: 'Jan', sales: 1200000, units: 85 },
        { name: 'Feb', sales: 950000, units: 62 },
        { name: 'Mar', sales: 1500000, units: 104 },
        { name: 'Apr', sales: 1850000, units: 128 },
      ];
    }
    return [
      { name: '2022', sales: 12000000, units: 850 },
      { name: '2023', sales: 15500000, units: 1120 },
      { name: '2024', sales: 18200000, units: 1340 },
    ];
  }, [posPeriod]);

  const filteredProducts = useMemo(() => {
    return models.filter(m => {
      const matchesSearch = m.name.toLowerCase().includes(productSearch.toLowerCase()) || 
                           m.category.toLowerCase().includes(productSearch.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || m.category === categoryFilter;
      
      const totalStock = inventory.filter(i => i.modelId === m.id).reduce((sum, i) => sum + i.quantity, 0);
      const isLow = inventory.filter(i => i.modelId === m.id).some(i => i.quantity > 0 && i.quantity <= i.lowStockThreshold);
      
      const status = totalStock === 0 ? 'Out of Stock' : isLow ? 'Low Stock' : 'In Stock';
      const matchesStatus = statusFilter === 'All' || status === statusFilter;
      
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [productSearch, categoryFilter, statusFilter, inventory, models]);

  const addAuditLog = (type: Transaction['type'], modelId: string, branch: string, quantity: number) => {
    const newLog: Transaction = {
      id: generateId('T'),
      type,
      modelId,
      branch,
      quantity,
      date: new Date().toISOString().split('T')[0],
      user: loginEmail || 'system@fidelo.com',
      role: role
    };
    setTransactions(prev => [newLog, ...prev]);
  };

  const updateRequestStatus = (id: string, newStatus: RequestStatus) => {
    const request = requests.find(r => r.id === id);
    if (!request) return;

    // Side effects based on status change
    if (newStatus === 'In-Transit') {
      // Deduct from source branch
      setInventory(prev => prev.map(item => {
        if (item.branch === request.targetBranch && item.modelId === request.modelId) {
          return { ...item, quantity: Math.max(0, item.quantity - request.quantity) };
        }
        return item;
      }));
      addAuditLog('Stock-Out', request.modelId, request.targetBranch, request.quantity);
    } 
    
    if (newStatus === 'Received') {
      // Add to requesting branch
      setInventory(prev => prev.map(item => {
        if (item.branch === request.requestingBranch && item.modelId === request.modelId) {
          return { ...item, quantity: item.quantity + request.quantity };
        }
        return item;
      }));
      addAuditLog('Unit Request', request.modelId, request.requestingBranch, request.quantity);
      addAuditLog('Stock-In', request.modelId, request.requestingBranch, request.quantity);
      
      // Notify Admin that it's completed
      addNotification(
        'Request Completed',
        `${request.requestingBranch} has received ${request.quantity} units from ${request.targetBranch}.`,
        'success',
        'Owner / Admin'
      );
    }

    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    
    // Notifications logic
    const model = models.find(m => m.id === request.modelId);
    
    // Notify requesting branch
    if (newStatus !== 'Pending') {
      addNotification(
        `Request ${newStatus}`,
        `Your request for ${request.quantity}x ${model?.name || 'units'} is now ${newStatus}.`,
        newStatus === 'Rejected' ? 'alert' : 'success',
        undefined,
        request.requestingBranch
      );
    }

    // Notify source branch (targetBranch) when approved to dispatch
    if (newStatus === 'Approved') {
      addNotification(
        'Action Required: Dispatch',
        `Admin approved ${request.requestingBranch}'s request. Please dispatch ${request.quantity}x ${model?.name || 'units'}.`,
        'warning',
        undefined,
        request.targetBranch
      );
    }

    const statusMessages: Record<RequestStatus, string> = {
      'Pending': 'Request reset to pending',
      'Approved': 'Request approved by Admin',
      'In-Transit': 'Units dispatched & in-transit',
      'Received': 'Units received & inventory updated',
      'Rejected': 'Request has been rejected'
    };
    
    showToast(statusMessages[newStatus] || `Status updated to ${newStatus}`);
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentLocation === 'All' || currentLocation === 'Naga Warehouse') {
      showToast("Warehouse and Admin cannot create unit requests in this demo.", "error");
      return;
    }

    const newReq: UnitRequest = {
      id: generateId('R'),
      requestingBranch: currentLocation as BranchLocation,
      targetBranch: newRequestData.targetBranch,
      modelId: newRequestData.modelId,
      quantity: newRequestData.quantity,
      status: 'Pending',
      dateRequested: new Date().toISOString().split('T')[0],
      reason: newRequestData.reason
    };

    setRequests(prev => [newReq, ...prev]);
    setIsRequestModalOpen(false);
    
    // Notify Admin
    const model = models.find(m => m.id === newRequestData.modelId);
    addNotification(
      'New Unit Request',
      `${currentLocation} requested ${newRequestData.quantity}x ${model?.name || 'units'} from ${newRequestData.targetBranch}.`,
      'info',
      'Owner / Admin'
    );

    showToast(`Request submitted to ${newRequestData.targetBranch}! Awaiting Admin approval.`);
    setNewRequestData({ modelId: 'M1', quantity: 1, targetBranch: 'Naga Warehouse', reason: '' });
  };

  const handleExport = () => {
    let dataToExport: any[] = [];
    let filename = 'fidelo_export.csv';

    if (view === 'products') {
      dataToExport = models.map(m => ({
        Name: m.name,
        Category: m.category,
        Price: m.price,
        Specifications: m.specifications
      }));
      filename = 'products_list.csv';
    } else if (view === 'inventory') {
      dataToExport = inventory.map(item => {
        const model = models.find(m => m.id === item.modelId);
        return {
          Branch: item.branch,
          Product: model?.name || 'Unknown',
          Category: model?.category || 'Unknown',
          CurrentStock: item.quantity,
          Threshold: item.lowStockThreshold,
          Status: item.quantity <= item.lowStockThreshold ? 'LOW' : 'OK'
        };
      });
      filename = `inventory_export_${currentLocation}.csv`;
    } else if (view === 'requests') {
      dataToExport = requests.map(r => ({
        ID: r.id,
        From: r.targetBranch,
        To: r.requestingBranch,
        Model: models.find(m => m.id === r.modelId)?.name || 'Unknown',
        Quantity: r.quantity,
        Status: r.status,
        Date: r.dateRequested
      }));
      filename = 'branch_requests.csv';
    }

    if (dataToExport.length === 0) {
      showToast("Nothing to export in this view", "error");
      return;
    }

    const headers = Object.keys(dataToExport[0]);
    const csvContent = [
      headers.join(','),
      ...dataToExport.map(row => headers.map(header => `"${row[header]}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Exported ${dataToExport.length} records successfully.`);
  };

  const navigateToBranchInventory = (branch: BranchLocation, modelId: string) => {
    setAdminPerspective(branch);
    setSearchQuery(models.find(m => m.id === modelId)?.name || '');
    setView('inventory');
    showToast(`Navigated to ${branch} inventory.`);
  };

  const handleAddStock = (item: InventoryItem) => {
    setInventory(prev => prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 5 } : i));
    const model = models.find(m => m.id === item.modelId);
    showToast(`Added 5 units of ${model?.name} to ${item.branch}`);
    addAuditLog('Stock-In', item.modelId, item.branch, 5);
  };

  const handleAdminPushStock = (item: InventoryItem) => {
    if (role !== 'Owner / Admin') return;
    if (item.branch === 'Naga Warehouse') {
      showToast("Units are already at the main Warehouse.");
      return;
    }
    
    // Proactive push from Naga Warehouse to the branch
    const warehouseStock = inventory.find(i => i.branch === 'Naga Warehouse' && i.modelId === item.modelId);
    if (!warehouseStock || warehouseStock.quantity < 5) {
      showToast("Insufficient stock in Naga Warehouse to push units.", "error");
      return;
    }

    // Deduct from Warehouse
    setInventory(prev => prev.map(i => {
      if (i.branch === 'Naga Warehouse' && i.modelId === item.modelId) {
        return { ...i, quantity: i.quantity - 5 };
      }
      if (i.id === item.id) {
        return { ...i, quantity: i.quantity + 5 };
      }
      return i;
    }));

    const model = models.find(m => m.id === item.modelId);
    addAuditLog('Stock-Out', item.modelId, 'Naga Warehouse', 5);
    addAuditLog('Stock-In', item.modelId, item.branch, 5);
    
    addNotification(
      'Stock Replenished',
      `Admin proactively sent 5x ${model?.name} to your branch.`,
      'success',
      undefined,
      item.branch
    );

    showToast(`Proactively dispatched 5 units to ${item.branch}`);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError(null);
    
    // Simulate login delay
    setTimeout(() => {
      const email = loginEmail.toLowerCase().trim();
      const password = loginPassword;
      
      let matchedCreds = Object.values(CREDENTIALS).find(c => c.email === email && c.password === password);
      
      // Allow any email with 'customer2026' password to sign in as Customer
      if (!matchedCreds && password === 'customer2026' && email.includes('@')) {
        matchedCreds = {
          email: email,
          password: 'customer2026',
          role: 'Customer' as UserRole
        };
      }
      
      if (matchedCreds) {
        setRole(matchedCreds.role);
        setIsAuthenticated(true);
        setIsLoggingIn(false);
        if (matchedCreds.role === 'Customer') {
          setView('products');
        }
      } else {
        setLoginError("Invalid email or password. Please check your credentials.");
        setIsLoggingIn(false);
      }
    }, 1500);
  };

  const handleOpenProductModal = (product?: EbikeModel) => {
    if (product) {
      setEditingProduct(product);
      setProductFormData({ ...product });
    } else {
      setEditingProduct(null);
      setProductFormData({
        id: generateId('M'),
        name: '',
        category: 'Electric Scooter',
        price: 0,
        specifications: '',
        description: '',
        imageIcon: 'scooter-red'
      });
    }
    setIsProductModalOpen(true);
  };

  const handleProductImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProductFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const data = productFormData as EbikeModel;
    
    if (editingProduct) {
      setModels(prev => prev.map(m => m.id === editingProduct.id ? data : m));
      showToast(`${data.name} updated successfully`, 'success');
    } else {
      setModels(prev => [...prev, data]);
      showToast(`${data.name} added to catalog`, 'success');
      
      // Also add initial inventory for the new product at Naga Warehouse
      const newInv: InventoryItem = {
        id: generateId('I'),
        modelId: data.id,
        branch: 'Naga Warehouse',
        quantity: 0,
        lowStockThreshold: 5
      };
      setInventory(prev => [...prev, newInv]);
    }
    
    setIsProductModalOpen(false);
  };

  const handleDeleteProduct = (productId: string) => {
    const model = models.find(m => m.id === productId);
    if (!model) return;
    
    setModels(prev => prev.filter(m => m.id !== productId));
    setInventory(prev => prev.filter(i => i.modelId !== productId));
    showToast(`${model.name} has been removed from catalog`, 'success');
    addAuditLog('Stock-Out', productId, 'Naga Warehouse', 0); // Marking deletion in logs
  };

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedModelForBuy) return;

    const refNum = `FID-${Math.floor(100000 + Math.random() * 900000)}`;
    const newApp: Application = {
      id: generateId('APP'),
      referenceNumber: refNum,
      productId: selectedModelForBuy.id,
      productName: selectedModelForBuy.name,
      customerName: applicationFormData.customerName,
      customerEmail: applicationFormData.customerEmail,
      customerPhone: applicationFormData.customerPhone,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending',
    };

    setApplications(prev => [...prev, newApp]);
    setLastSubmittedApplication(newApp);
    setIsApplicationModalOpen(false);
    setApplicationFormData({ customerName: '', customerEmail: '', customerPhone: '' });
    
    addNotification(
      'New Purchase Application',
      `${newApp.customerName} applied to buy ${selectedModelForBuy.name}. Ref: ${refNum}`,
      'info',
      'Owner / Admin'
    );
  };

  const handleUpdateStock = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const branch = formData.get('branch') as string;
    const modelId = formData.get('modelId') as string;
    const quantity = parseInt(formData.get('quantity') as string);

    setInventory(prev => {
      const exists = prev.find(i => i.branch === branch && i.modelId === modelId);
      if (exists) {
        return prev.map(i => (i.branch === branch && i.modelId === modelId) ? { ...i, quantity: i.quantity + quantity } : i);
      } else {
        return [...prev, {
          id: generateId('I'),
          modelId,
          branch: branch as BranchLocation,
          quantity,
          lowStockThreshold: 5
        }];
      }
    });

    addAuditLog('Stock-In', modelId, branch, quantity);
    showToast(`Added ${quantity} units to ${branch}`, 'success');
    setIsStockModalOpen(false);
  };

  if (isForgotPasswordOpen) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-white rounded-[2.5rem] p-12 shadow-2xl space-y-8 text-center"
        >
          <div className="w-20 h-20 bg-orange-100 text-orange-600 rounded-3xl flex items-center justify-center mx-auto">
            <Lock size={40} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Forgot Password?</h3>
            <p className="text-slate-500 text-sm">Enter your email address and we'll send you instructions to reset your password.</p>
          </div>
          <div className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input type="email" placeholder="Enter your registered email" className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none" />
            </div>
            <button 
              onClick={() => {
                showToast("Password reset link sent to your email!", "success");
                setIsForgotPasswordOpen(false);
              }}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm"
            >
              Send Reset Link
            </button>
            <button onClick={() => setIsForgotPasswordOpen(false)} className="text-sm font-bold text-slate-400 hover:text-slate-600">Back to Login</button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-5xl bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[600px]"
        >
          {/* Left Panel */}
          <div 
            className="md:w-5/12 bg-[#0b1a20] p-12 text-white flex flex-col relative overflow-hidden transition-all duration-700"
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(11, 26, 32, 0.94), rgba(11, 26, 32, 0.88)), url("${landingSettings.imageUrl || ''}")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#f05a28]/10 rounded-full -mr-32 -mt-32 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#f05a28]/5 rounded-full -ml-32 -mb-32 blur-3xl" />

            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="flex items-center gap-3 mb-12">
                  <FideloLogo size={42} />
                  <span className="font-display font-bold text-2xl tracking-tight">FIDELO</span>
                </div>

                <h2 className="text-4xl lg:text-5xl font-display font-bold leading-tight mb-6">
                  {landingSettings.title1}<br />
                  <span className="text-orange-400">{landingSettings.title2}</span>
                </h2>

                <p className="text-slate-300 text-xs leading-relaxed mb-8 max-w-xs font-medium">
                  {landingSettings.description}
                </p>

                <ul className="space-y-3.5 mb-8">
                  {landingSettings.bullets.map((text: string, i: number) => (
                    <motion.li 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      key={i} 
                      className="flex items-center gap-3 text-xs font-medium"
                    >
                      <div className="w-5 h-5 rounded-full bg-orange-500/15 flex items-center justify-center text-orange-400 shrink-0">
                        <CheckCircle2 size={12} />
                      </div>
                      <span className="text-slate-200">{text}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-6 border-t border-white/10 mt-auto">
                {['Bulan', 'Burabod', 'Naga Warehouse'].map(branch => (
                  <span key={branch} className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#f05a28]" />
                    {branch}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div className="md:w-7/12 p-12 lg:p-20 flex flex-col justify-center">
            <div className="max-w-md mx-auto w-full">
              <header className="mb-10 text-center md:text-left">
                <h3 className="text-3xl font-bold text-slate-800 mb-2 flex items-center justify-center md:justify-start gap-2">
                  Welcome back <span className="animate-bounce">👋</span>
                </h3>
                <p className="text-slate-500 text-sm">Sign in to your account to continue</p>
              </header>

              <form onSubmit={handleLogin} className="space-y-6">
                <AnimatePresence>
                  {loginError && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-red-50 border border-red-100 p-4 rounded-2xl flex items-center gap-3 text-red-600 text-xs font-semibold"
                    >
                      <AlertCircle size={16} />
                      {loginError}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">Email address</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#f05a28] transition-colors" size={18} />
                    <input 
                      type="email" 
                      required
                      placeholder="Enter your Email address"
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-[#f05a28] transition-all font-bold"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2 px-1">
                    Try: <span className="font-mono text-slate-500">Your Email Address</span> (Password: <span className="font-mono text-slate-500 font-bold">customer2026</span>)
                  </p>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Password</label>
                  </div>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#f05a28] transition-colors" size={18} />
                    <input 
                      type={showPassword ? "text" : "password"} 
                      required
                      placeholder="Enter your password"
                      className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-[#f05a28] transition-all font-mono"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2 px-1">
                    Password: <span className="font-mono text-slate-500">{
                      activeLoginTab === 'Owner' ? 'admin123' :
                      activeLoginTab === 'Staff' ? 'bulan2026 or burabod2026' :
                      'naga2026'
                    }</span>
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <div 
                      onClick={() => setRememberMe(!rememberMe)}
                      className={`w-4 h-4 border-2 rounded transition-all flex items-center justify-center overflow-hidden ${
                        rememberMe ? "border-[#f05a28] bg-[#f05a28]" : "border-slate-300 bg-white"
                      }`}
                    >
                      {rememberMe && <CheckCircle2 size={10} className="text-white" />}
                    </div>
                    <span className="text-xs text-slate-500 font-medium select-none">Keep me signed in</span>
                  </label>
                  <button 
                    type="button" 
                    onClick={() => setIsForgotPasswordOpen(true)}
                    className="text-xs font-bold text-[#f05a28] hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                <button 
                  disabled={isLoggingIn}
                  className="w-full py-4 bg-[#f05a28] text-white rounded-2xl font-bold text-sm shadow-xl shadow-orange-500/20 hover:bg-[#d44c1d] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-wait"
                >
                  {isLoggingIn ? 'Authenticating...' : 'Sign In →'}
                </button>
              </form>

              <footer className="mt-12 text-center">
                <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-widest font-medium">
                  Having trouble signing in? Contact your <button className="text-[#f05a28] font-bold hover:underline">system administrator</button>.
                </p>
                <p className="text-[10px] text-slate-400 mt-4">
                  Fidelo E-Bike Store - Sorsogon • Powered by React.js + Node.js
                </p>
              </footer>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-80 bg-[#111827] border-r border-slate-800/10 flex flex-col h-screen shrink-0 relative z-30 shadow-2xl overflow-y-auto">
        <div className="p-8">
          <div className="flex items-center gap-3.5 mb-12">
            <FideloLogo size={42} className="shrink-0" />
            <div>
              <h1 className="text-xl font-black text-white tracking-tighter leading-none">FIDELO</h1>
              <span className="text-[10px] font-bold text-orange-500 tracking-[0.2em] uppercase opacity-80">E-Bike Store</span>
            </div>
          </div>

          <div className="space-y-10">
            {/* Perspective Switcher for Admin Only */}
            {role === 'Owner / Admin' && (
              <div className="px-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 block">Perspective</label>
                <div className="relative">
                  <select 
                    value={currentLocation}
                    onChange={(e) => setAdminPerspective(e.target.value as BranchLocation | 'All')}
                    className="w-full bg-slate-800/40 border border-slate-700/50 text-white text-[11px] font-bold py-3.5 px-4 rounded-xl appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                  >
                    <option value="All">Global Overview</option>
                    <option value="Bulan">Bulan Branch</option>
                    <option value="Burabod">Burabod Branch</option>
                    <option value="Naga Warehouse">Naga Warehouse</option>
                  </select>
                  <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                </div>
              </div>
            )}

            {/* Main Navigation */}
            <div>
              <div className="flex flex-col gap-1.5">
                {role !== 'Customer' && (
                  <NavItem active={view === 'dashboard'} onClick={() => setView('dashboard')} icon={<LayoutDashboard size={20} />} label="Dashboard" />
                )}
                {role !== 'Customer' && (
                  <>
                    <NavItem active={view === 'inventory'} onClick={() => setView('inventory')} icon={<ArrowUpDown size={20} />} label="Stock In / Out" />
                    <NavItem active={view === 'requests'} onClick={() => setView('requests')} icon={<Repeat size={20} />} label="Inter-Branch Requests" badge={2} />
                  </>
                )}
              </div>
            </div>

            {/* Management Section */}
            <div>
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] px-4 mb-4">Management</p>
              <div className="flex flex-col gap-1.5">
                <NavItem active={view === 'products'} onClick={() => setView('products')} icon={<Package size={20} />} label="Products" />
                {role !== 'Customer' && (
                  <>
                    <NavItem active={view === 'users'} onClick={() => setView('users')} icon={<Users size={20} />} label="User Management" />
                    {role === 'Owner / Admin' && (
                      <NavItem active={view === 'landing-page'} onClick={() => setView('landing-page')} icon={<Globe size={20} />} label="Landing Page" />
                    )}
                    <NavItem active={view === 'reports'} onClick={() => setView('reports')} icon={<BarChart3 size={20} />} label="Reports" />
                  </>
                )}
              </div>
            </div>

            {/* Account Section */}
            <div>
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] px-4 mb-4">Account</p>
              <div className="flex flex-col gap-1.5">
                <NavItem active={false} onClick={() => setIsNotificationOpen(true)} icon={<Bell size={20} />} label="Notifications" badge={5} />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto p-6 space-y-3 border-t border-slate-800/20 bg-[#0f172a]/40">
           {/* Dynamic User Card */}
           <div className="p-6 rounded-[2rem] flex items-center gap-4 bg-slate-900/40 border border-slate-800/60 shadow-xl">
              <div className="w-12 h-12 rounded-full bg-[#f05a28] flex items-center justify-center text-white font-black text-sm shrink-0 shadow-lg shadow-[#f05a28]/20 group-hover:scale-110 transition-transform">
                {role?.substring(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 font-display">
                <p className="text-sm font-bold text-white truncate">{role?.split('(')[0].trim()}</p>
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.15em] leading-none mt-2 opacity-70">
                  {currentLocation === 'All' ? 'Administrator' : `${currentLocation} Access`}
                </p>
              </div>
           </div>
           
           <button 
             onClick={() => setIsAuthenticated(false)} 
             className="flex items-center justify-center gap-3 text-sm font-bold text-slate-400 hover:text-white hover:bg-red-500/10 transition-all w-full py-4 rounded-[1.5rem] group border border-transparent hover:border-red-500/20"
           >
             <LogOut size={16} className="opacity-60 group-hover:opacity-100 group-hover:text-red-500 transition-all" />
             <span className="group-hover:text-red-500 transition-all">Sign Out</span>
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 md:p-10 lg:p-12 overflow-y-auto max-h-screen">
        <header className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight flex items-center gap-3">
              {view === 'dashboard' && 'Operations Overview'}
              {view === 'inventory' && (currentLocation === 'All' ? 'Global Inventory' : `${currentLocation} Inventory`)}
              {view === 'requests' && 'Transfer Requests'}
              {view === 'history' && 'Transaction History'}
              {view === 'products' && 'Products'}
              {view === 'users' && 'User Management'}
              {view === 'reports' && 'Analytics Reports'}
              {view === 'landing-page' && 'Landing Page Editor'}
              {view === 'dashboard' && <span className="bg-orange-100 text-orange-600 text-[10px] uppercase px-2 py-0.5 rounded-full font-bold">Real-time</span>}
            </h2>
            <p className="text-slate-500 text-sm mt-1 font-medium">
              {view === 'products' ? (
                'Manage e-bike models and spare parts'
              ) : (
                <>
                  Active as <span className="text-slate-900 font-bold">{role}</span> 
                  {currentLocation !== 'All' && <span className="text-slate-400"> • </span>}
                  {currentLocation !== 'All' && <span className="text-orange-600 font-bold uppercase text-[10px] tracking-widest">{currentLocation} Office</span>}
                </>
              )}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {view === 'products' ? (
              <>
                 <button className="w-11 h-11 glass-panel rounded-2xl flex items-center justify-center hover:bg-white transition-all text-slate-600 shadow-sm">
                   <Bell size={20} />
                 </button>
                 {role !== 'Customer' && (
                   <>
                     <button 
                       onClick={handleExport}
                       className="flex items-center gap-2 px-6 py-3 glass-panel rounded-2xl text-sm font-bold text-slate-700 hover:bg-white transition-all shadow-sm"
                     >
                       <Download size={18} /> Export
                     </button>
                     <button 
                       onClick={() => handleOpenProductModal()}
                       className="flex items-center gap-2 px-8 py-3 bg-[#f05a28] text-white rounded-2xl text-sm font-bold shadow-xl shadow-orange-500/20 hover:bg-[#d44c1d] transition-all"
                     >
                       <Plus size={20} /> Add Product
                     </button>
                   </>
                 )}
              </>
            ) : (
              <div className="flex items-center gap-4 relative">
                <button 
                  onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                  className="relative w-11 h-11 glass-panel rounded-2xl flex items-center justify-center hover:bg-white transition-all shadow-sm"
                >
                  <Bell size={20} className={filteredNotifications.length > 0 ? "text-orange-500 animate-pulse" : "text-slate-600"} />
                  {filteredNotifications.some(n => !n.read) && (
                    <span className="absolute top-1.5 right-1.5 w-3 h-3 bg-red-500 border-2 border-white rounded-full"></span>
                  )}
                </button>
                
                <AnimatePresence>
                  {isNotificationOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 top-16 w-80 bg-white rounded-3xl shadow-2xl border border-slate-100 z-50 overflow-hidden"
                    >
                      <div className="p-5 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                        <h4 className="text-[10px] font-black text-slate-800 uppercase tracking-widest">Notifications</h4>
                        <button onClick={clearNotifications} className="text-[10px] font-bold text-slate-400 hover:text-red-500 uppercase transition-colors">Clear All</button>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {filteredNotifications.length > 0 ? (
                          filteredNotifications.map(n => (
                            <div key={n.id} className="p-5 border-b border-slate-50 hover:bg-slate-50 transition-colors">
                              <div className="flex items-start gap-4">
                                <div className={`mt-1.5 w-2.5 h-2.5 rounded-full shrink-0 shadow-sm ${
                                  n.type === 'alert' ? 'bg-red-500 ring-4 ring-red-500/10' : 
                                  n.type === 'warning' ? 'bg-amber-500 ring-4 ring-amber-500/10' : 'bg-blue-500 ring-4 ring-blue-500/10'
                                }`} />
                                <div className="space-y-1">
                                  <p className="text-xs font-bold text-slate-800 leading-tight">{n.title}</p>
                                  <p className="text-[11px] text-slate-500 leading-relaxed font-medium">{n.message}</p>
                                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{n.date}</p>
                                </div>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="py-16 text-center space-y-4">
                            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto">
                              <Bell size={24} className="text-slate-200" />
                            </div>
                            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-none">No active alerts</p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="h-8 w-[1px] bg-slate-200 mx-1" />
                
                <div className="flex items-center gap-4 bg-white border border-slate-200 pl-2 pr-5 py-2 rounded-2xl shadow-sm hover:border-slate-300 transition-all cursor-default group">
                  <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
                    {role.charAt(0)}
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none mb-1">Access Level</p>
                    <p className="text-xs font-bold text-slate-800 leading-none">
                      {role === 'Owner / Admin' ? 'Administrator' : 
                       role === 'Warehouse Manager (Naga)' ? 'Dispatcher' : 'Store Staff'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {view === 'products' && (
            <motion.div key="prod" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="space-y-8">
              {/* Product Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard label="Total Products" value={productStats.totalProducts} subtext="All Categories" color="emerald" />
                <StatCard label="E-Bike Models" value={productStats.ebikesCount} subtext="Units" color="blue" />
                <StatCard label="Spare Parts" value={productStats.partsCount} subtext="Parts" color="emerald" />
                <StatCard label="Low Stock Items" value={productStats.lowStockCount} subtext="Alert" color="amber" alert={productStats.lowStockCount > 0} />
              </div>

              {/* Banner Alert */}
              {productStats.lowStockCount > 0 && (
                 <motion.div 
                   initial={{ opacity: 0, x: -20 }} 
                   animate={{ opacity: 1, x: 0 }}
                   className="bg-amber-50 border border-amber-100 rounded-2xl p-4 flex items-center justify-between shadow-sm"
                 >
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                          <AlertCircle size={18} />
                       </div>
                       <p className="text-sm text-amber-800 font-medium">
                         <span className="font-bold">{productStats.lowStockCount} products</span> are running low on stock. Check and restock soon.
                       </p>
                    </div>
                 </motion.div>
              )}

              {/* Filters */}
              <div className="flex flex-col xl:flex-row gap-4">
                 <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="text" 
                      placeholder="Search products..." 
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/10 focus:border-orange-500 transition-all shadow-sm"
                    />
                 </div>
                 <div className="flex flex-wrap items-center gap-3">
                    <select 
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value as any)}
                      className="px-6 py-3.5 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/10 shadow-sm text-sm font-bold text-slate-600"
                    >
                      <option value="All">All Categories</option>
                      {[
                        'Electric Scooter', 'High Power', 'City Rider', 'Premium', 
                        'Battery', 'Frame', 'Brakes', 'Cargo'
                      ].map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                    <select 
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value as any)}
                      className="px-6 py-3.5 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/10 shadow-sm text-sm font-bold text-slate-600"
                    >
                      <option value="All">All Status</option>
                      <option value="In Stock">In Stock</option>
                      <option value="Low Stock">Low Stock</option>
                      <option value="Out of Stock">Out of Stock</option>
                    </select>
                    <div className="flex items-center p-1 bg-slate-100 rounded-2xl h-full border border-slate-200/50">
                       <button 
                         onClick={() => setProductViewMode('grid')}
                         className={`p-2.5 rounded-xl transition-all ${productViewMode === 'grid' ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
                       >
                         <LayoutGrid size={18} />
                       </button>
                       <button 
                         onClick={() => setProductViewMode('list')}
                         className={`p-2.5 rounded-xl transition-all ${productViewMode === 'list' ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"}`}
                       >
                         <List size={18} />
                       </button>
                    </div>
                 </div>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8 pb-20">
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map(model => {
                    const mInventory = inventory.filter(i => i.modelId === model.id);
                    const totalQty = mInventory.reduce((sum, i) => sum + i.quantity, 0);
                    const isLow = mInventory.some(i => i.quantity > 0 && i.quantity <= i.lowStockThreshold);
                    const statusText = totalQty === 0 ? 'Out of Stock' : isLow ? `Low Stock (${totalQty})` : `In Stock (${totalQty})`;
                    const statusColor = totalQty === 0 ? 'bg-red-50 text-red-600' : isLow ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600';
                    
                    return (
                      <motion.div 
                        key={model.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="glass-panel group flex flex-col items-center bg-white rounded-[2.5rem] overflow-hidden hover:shadow-2xl hover:shadow-slate-200/50 transition-all border-none relative"
                      >
                         {/* Delete Button */}
                         <button 
                           onClick={(e) => {
                             e.stopPropagation();
                             handleDeleteProduct(model.id);
                           }}
                           className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 backdrop-blur shadow-sm text-red-500 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center hover:bg-red-500 hover:text-white z-20"
                           title="Delete Product"
                         >
                           <X size={14} />
                         </button>
                         <div className="w-full h-64 flex items-center justify-center bg-slate-50 relative overflow-hidden">
                            {model.imageUrl ? (
                               <img src={model.imageUrl} alt={model.name} className="w-full h-full object-contain p-6 drop-shadow-2xl group-hover:scale-110 transition-transform duration-500" />
                            ) : (
                               /* Icon Placeholder based on type */
                               <div className="text-slate-900 group-hover:scale-110 transition-transform duration-500">
                                  {model.imageIcon?.includes('scooter') && <Bike size={120} className={
                                    model.imageIcon.includes('red') ? 'text-red-500' : 
                                    model.imageIcon.includes('blue') ? 'text-blue-500' : 
                                    model.imageIcon.includes('green') ? 'text-emerald-500' : 'text-amber-500'
                                  } />}
                                  {model.imageIcon?.includes('bike') && <Bike size={120} className="text-purple-500" />}
                                  {model.imageIcon === 'battery' && <Battery size={120} className="text-emerald-500" />}
                                  {model.imageIcon === 'gear' && <Settings2 size={120} className="text-slate-400 opacity-50" />}
                                  {model.imageIcon === 'wrench' && <Wrench size={120} className="text-amber-500" />}
                               </div>
                            )}
                         </div>
                         
                         <div className="p-8 w-full">
                            <div className="mb-6">
                               <h4 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-orange-600 transition-colors">{model.name}</h4>
                               <p className="text-xs font-bold text-slate-400 transition-colors">{model.description || model.category}</p>
                            </div>

                            <div className="flex items-center justify-between mb-8">
                               <span className="text-2xl font-display font-bold text-slate-900">₱{model.price.toLocaleString()}</span>
                               <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusColor}`}>
                                 {statusText}
                               </span>
                            </div>

                             <div className="grid grid-cols-2 gap-3">
                                {role !== 'Customer' ? (
                                  <>
                                    <button 
                                      onClick={() => handleOpenProductModal(model)}
                                      className="py-3.5 bg-slate-50 text-slate-600 rounded-2xl text-sm font-bold hover:bg-slate-100 transition-all"
                                    >
                                      Edit
                                    </button>
                                    <button 
                                      onClick={() => {
                                        setView('inventory');
                                        setSearchQuery(model.name);
                                      }}
                                      className="py-3.5 bg-slate-900 text-white rounded-2xl text-sm font-bold hover:bg-black transition-all shadow-lg"
                                    >
                                      View Stock
                                    </button>
                                  </>
                                ) : (
                                  <button 
                                    onClick={() => {
                                      setSelectedModelForBuy(model);
                                      setIsApplicationModalOpen(true);
                                    }}
                                    className="col-span-2 py-3.5 bg-[#f05a28] text-white rounded-2xl text-sm font-bold hover:bg-[#d94a1d] transition-all shadow-lg shadow-orange-600/20 flex items-center justify-center gap-2"
                                  >
                                    <ShoppingBag size={18} />
                                    Buy Now
                                  </button>
                                )}
                             </div>
                         </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
          {view === 'dashboard' && (
            <motion.div 
              key="dash" 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -20 }} 
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
                <StatCard 
                  label={role === 'Customer' ? "Total Models" : (currentLocation === 'All' ? "Total Inventory" : "Branch Inventory")} 
                  value={role === 'Customer' ? stats.totalProducts : stats.totalUnits} 
                  subtext={role === 'Customer' ? "E-Bikes & Parts" : (currentLocation === 'All' ? "Global Units" : `${currentLocation} Units`)} 
                  color="blue" 
                />
                {role !== 'Customer' ? (
                  <>
                    <StatCard 
                      label="Active Requests" 
                      value={stats.activeRequests} 
                      subtext="In Progress" 
                      color="orange" 
                    />
                    <StatCard 
                      label="Low Stock Alerts" 
                      value={stats.criticalLevels} 
                      subtext="Require Action" 
                      color="amber" 
                      alert={stats.criticalLevels > 0} 
                    />
                    <StatCard 
                      label={currentLocation === 'All' ? "Branches Online" : "System Status"} 
                      value={currentLocation === 'All' ? stats.branchesCount : "Active"} 
                      subtext={currentLocation === 'All' ? "Active Hubs" : "Connected"} 
                      color="emerald" 
                    />
                  </>
                ) : (
                  <>
                    <StatCard 
                      label="Available E-Bikes" 
                      value={stats.ebikesCount} 
                      subtext="Premium Selection" 
                      color="orange" 
                    />
                    <StatCard 
                      label="Spare Parts" 
                      value={stats.partsCount} 
                      subtext="Maintenance & Repair" 
                      color="emerald" 
                    />
                     <StatCard 
                      label="Stores" 
                      value={stats.branchesCount} 
                      subtext="Visit us Today" 
                      color="amber" 
                    />
                  </>
                )}
              </div>

              {/* Branch/Perspective Header - Priority for specific branches */}
              {role !== 'Customer' && currentLocation !== 'All' && (
                <section className="glass-panel p-8 rounded-[3rem] border border-orange-100/50 bg-gradient-to-br from-white to-orange-50/30">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-orange-600 rounded-[2rem] flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-orange-600/20">
                        {currentLocation.substring(0, 1)}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-slate-900">{currentLocation} Branch Profile</h3>
                        <div className="flex items-center gap-4 mt-2">
                           <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                             Online Now
                           </span>
                           <span className="text-slate-300">|</span>
                           <span className="text-xs font-bold text-slate-500">{stats.criticalLevels} stock alerts pending</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => setView('inventory')} className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all">Inventory Status</button>
                      <button onClick={() => setIsRequestModalOpen(true)} className="px-6 py-3 bg-orange-600 text-white rounded-2xl text-xs font-bold shadow-lg shadow-orange-600/20 hover:bg-orange-700 transition-all">Create Request</button>
                    </div>
                  </div>
                </section>
              )}

              {/* Point of Sales Report Section */}
              {role !== 'Customer' && (
                <section className="glass-panel p-8 rounded-[3rem] shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                    <TrendingUp size={240} />
                  </div>
                  
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 relative z-10">
                    <div>
                      <h3 className="text-2xl font-bold flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-orange-600/10 flex items-center justify-center text-orange-600">
                          <DollarSign size={20} />
                        </div>
                        Point of Sales Performance
                      </h3>
                      <p className="text-sm text-slate-500 mt-2 font-medium">Tracking revenue and unit movement across chosen periods.</p>
                    </div>
                    
                    <div className="flex bg-slate-100/80 p-1.5 rounded-2xl gap-1">
                      {(['Day', 'Week', 'Month', 'Year'] as const).map((period) => (
                        <button
                          key={period}
                          onClick={() => setPosPeriod(period)}
                          className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all relative ${
                            posPeriod === period ? 'text-white' : 'text-slate-500 hover:text-slate-900'
                          }`}
                        >
                          {period}
                          {posPeriod === period && (
                            <motion.div 
                              layoutId="pos-period-active"
                              className="absolute inset-0 bg-orange-600 rounded-xl -z-10 shadow-lg shadow-orange-600/20"
                              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="h-[350px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={posChartData}>
                        <defs>
                          <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ea580c" stopOpacity={0.1}/>
                            <stop offset="95%" stopColor="#ea580c" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="name" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{fontSize: 12, fontWeight: 700, fill: '#94a3b8'}} 
                          dy={15}
                        />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{fontSize: 12, fontWeight: 700, fill: '#94a3b8'}} 
                          tickFormatter={(value) => `₱${(value / 1000).toLocaleString()}k`}
                        />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#fff', 
                            border: 'none', 
                            borderRadius: '1.5rem', 
                            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                            padding: '1.5rem'
                          }}
                          itemStyle={{ fontWeight: 'bold' }}
                          cursor={{ stroke: '#ea580c', strokeWidth: 2, strokeDasharray: '4 4' }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="sales" 
                          stroke="#ea580c" 
                          strokeWidth={4}
                          fillOpacity={1} 
                          fill="url(#colorSales)" 
                          animationDuration={1500}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Max Sales Period</p>
                        <p className="text-xl font-bold text-slate-900">{[...posChartData].sort((a,b)=>b.sales-a.sales)[0].name}</p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Revenue</p>
                        <p className="text-xl font-bold text-slate-900">₱{posChartData.reduce((a,b)=>a+b.sales,0).toLocaleString()}</p>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Units Moved</p>
                        <p className="text-xl font-bold text-slate-900">{posChartData.reduce((a,b)=>a+b.units,0)} Units</p>
                    </div>
                    <div className="p-6 bg-orange-600 rounded-3xl shadow-xl shadow-orange-600/20 text-white">
                        <p className="text-[10px] font-black text-white/60 uppercase tracking-widest mb-1">Target Achievement</p>
                        <p className="text-xl font-bold">92% Tracking</p>
                    </div>
                  </div>
                </section>
              )}

              {role === 'Customer' && (
                <section className="glass-panel p-10 rounded-[3rem] border border-orange-100 bg-gradient-to-br from-white to-orange-50/20">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 bg-[#f05a28] rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl shadow-orange-500/20">
                        <ClipboardList size={36} />
                      </div>
                      <div>
                        <h3 className="text-3xl font-display font-bold text-slate-900">Track Your Application</h3>
                        <p className="text-slate-500 font-medium mt-1">Found a bike you like? Enter your reference number to check status.</p>
                      </div>
                    </div>
                    <div className="flex-1 max-w-md w-full relative">
                      <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                      <input 
                        type="text" 
                        placeholder="Search Reference Number (e.g. FID-123456)" 
                        className="w-full pl-14 pr-32 py-5 bg-white border border-slate-200 rounded-[2rem] text-sm focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-[#f05a28] transition-all shadow-sm font-mono font-bold"
                      />
                      <button className="absolute right-2 top-2 bottom-2 px-6 bg-[#f05a28] text-white rounded-[1.5rem] text-xs font-bold hover:bg-[#d44c1d] transition-all">Track</button>
                    </div>
                  </div>
                </section>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  {currentLocation === 'All' && (
                    <section className="glass-panel p-8 rounded-3xl">
                      <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold">Branch-Level Stock Monitoring</h3>
                        <button 
                          onClick={() => setView('inventory')}
                          className="text-xs font-bold text-orange-600 uppercase tracking-widest hover:underline"
                        >
                          View Full Inventory
                        </button>
                      </div>
                      
                      <div className="space-y-6">
                        <BranchProgress name="Bulan Branch" current={inventory.filter(i => i.branch === 'Bulan').reduce((a,b)=>a+b.quantity,0)} max={100} color="bg-blue-500" />
                        <BranchProgress name="Burabod Branch" current={inventory.filter(i => i.branch === 'Burabod').reduce((a,b)=>a+b.quantity,0)} max={100} color="bg-emerald-500" />
                        <BranchProgress name="Naga Warehouse" current={inventory.filter(i => i.branch === 'Naga Warehouse').reduce((a,b)=>a+b.quantity,0)} max={150} color="bg-orange-500" />
                      </div>
                    </section>
                  )}

                  <DashboardCalendar />

                  <section className="glass-panel p-8 rounded-3xl">
                    <h3 className="text-xl font-bold mb-6">
                      {currentLocation === 'All' ? 'Critical Inventory Updates' : `Local Stock Alerts: ${currentLocation}`}
                    </h3>
                    <div className="space-y-4">
                      {(currentLocation === 'All' ? lowStockItems : lowStockItems.filter(i => i.branch === currentLocation)).length > 0 ? (
                        (currentLocation === 'All' ? lowStockItems : lowStockItems.filter(i => i.branch === currentLocation)).map(item => (
                          <div key={item.id} className="flex items-center justify-between p-4 bg-red-50 rounded-2xl border border-red-100">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-600">
                                <AlertCircle size={20} />
                              </div>
                              <div>
                                <p className="font-bold text-slate-800">{models.find(m => m.id === item.modelId)?.name}</p>
                                <p className="text-xs text-red-600 font-medium">{item.branch} • Only {item.quantity} units left</p>
                              </div>
                            </div>
                            <button 
                              onClick={() => {
                                if (role === 'Owner / Admin' || role === 'Warehouse Manager (Naga)') {
                                  showToast("Inventory restock should be managed through procurement or warehouse transfers.", "error");
                                } else {
                                  setIsRequestModalOpen(true);
                                }
                              }}
                              className="px-4 py-1.5 bg-red-600 text-white rounded-lg text-xs font-bold shadow-lg shadow-red-600/20"
                            >
                              RESTOCK
                            </button>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-12 text-slate-400">
                          <CheckCircle2 size={40} className="mx-auto mb-3 opacity-20" />
                          <p className="text-sm font-medium">All stock levels are above critical thresholds.</p>
                        </div>
                      )}
                    </div>
                  </section>
                </div>

                <div className="space-y-8">
                   <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white relative overflow-hidden group border border-slate-800 shadow-2xl">
                     <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-110 transition-transform">
                       <Truck size={80} />
                     </div>
                     <h4 className="font-bold text-xl mb-2 relative z-10">Unit Request Portal</h4>
                     <p className="text-sm text-slate-400 mb-8 relative z-10 leading-relaxed">
                       {currentLocation === 'All' ? 'Instantly request units from any branch.' : `Request restock for ${currentLocation} branch.`}
                     </p>
                     <div className="grid grid-cols-2 gap-3 relative z-10">
                       <button onClick={() => setView('requests')} className="py-4 bg-orange-500 rounded-2xl font-bold text-xs tracking-wide text-white hover:bg-orange-600 transition-all shadow-xl shadow-orange-500/20 flex items-center justify-center gap-2">
                         <Repeat size={14} />
                         Request
                       </button>
                       <button 
                         onClick={() => {
                           if (currentLocation === 'All') {
                             showToast("Select a branch perspective to add stock.", "error");
                           } else {
                             setIsStockModalOpen(true);
                           }
                         }} 
                         className="py-4 bg-slate-800 rounded-2xl font-bold text-xs tracking-wide text-white hover:bg-slate-700 transition-all border border-slate-700 flex items-center justify-center gap-2"
                       >
                         <Plus size={14} />
                         Add Stock
                       </button>
                     </div>
                   </div>

                   <section className="glass-panel p-8 rounded-3xl">
                     <h3 className="font-bold mb-6 flex items-center gap-2">
                       <History size={18} className="text-orange-500" />
                       Recent Activity
                     </h3>
                     <div className="space-y-6">
                       {dashboardActivity.length > 0 ? (
                         dashboardActivity.map(log => {
                           const model = models.find(m => m.id === log.modelId);
                           return (
                             <div key={log.id}>
                               <ActivityItem 
                                 type={log.type === 'Stock-In' ? 'in' : log.type === 'Stock-Out' ? 'out' : 'req'}
                                 branch={log.branch}
                                 qty={log.quantity.toString()}
                                 model={model?.name || 'Unknown'}
                                 time="Recently"
                               />
                             </div>
                           );
                         })
                       ) : (
                         <div className="py-8 text-center text-slate-400 text-xs font-bold uppercase tracking-widest opacity-30">No activities found</div>
                       )}
                     </div>
                   </section>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'inventory' && (
            <motion.div key="inv" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mb-8">
                <div className="relative flex-1 w-full max-w-md">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search by model or branch..." 
                    className="w-full pl-12 pr-4 py-3 glass-panel rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <button 
                      onClick={() => setIsFilterModalOpen(true)}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-3 glass-panel rounded-2xl text-sm font-bold text-slate-700"
                    >
                      <Filter size={16} /> Filter
                    </button>
                    <button 
                      onClick={() => {
                        if (currentLocation === 'All') {
                          showToast("Please select a branch perspective to add stock.", "error");
                        } else {
                          setIsStockModalOpen(true);
                        }
                      }}
                      className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-orange-600 text-white rounded-2xl text-sm font-bold shadow-lg shadow-orange-600/20 hover:bg-orange-700 transition-all"
                    >
                      <Plus size={18} /> Add Stock
                    </button>
                </div>
              </div>

              <div className="hidden md:block glass-panel rounded-3xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                      <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">Unit Model</th>
                      <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400 text-center">Category</th>
                      <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">Branch Location</th>
                      <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400 text-center">Stock Level</th>
                      <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">Status</th>
                      <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-slate-400">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInventory.map(item => {
                      const model = models.find(m => m.id === item.modelId);
                      const isLow = item.quantity <= item.lowStockThreshold;
                      return (
                        <tr key={item.id} className="hover:bg-slate-50/50 transition-colors border-b border-slate-50 group">
                          <td className="px-8 py-5 font-bold text-slate-800">{model?.name}</td>
                          <td className="px-8 py-5 text-center">
                            <span className="text-[10px] font-bold uppercase px-2 py-1 bg-slate-100 rounded-md text-slate-500">{model?.category}</span>
                          </td>
                          <td className="px-8 py-5">
                            <div className="flex items-center gap-2">
                              <Building2 size={14} className="text-slate-400" />
                              <span className="text-sm font-medium text-slate-600">{item.branch}</span>
                            </div>
                          </td>
                          <td className="px-8 py-5 text-center">
                            <span className={`text-xl font-display font-bold ${isLow ? "text-red-500" : "text-slate-900"}`}>{item.quantity}</span>
                          </td>
                          <td className="px-8 py-5">
                            {isLow ? (
                              <span className="flex items-center gap-1.5 text-red-500 text-[10px] font-bold uppercase">
                                <AlertCircle size={12} /> Low Stock
                              </span>
                            ) : (
                              <span className="flex items-center gap-1.5 text-emerald-500 text-[10px] font-bold uppercase">
                                <CheckCircle2 size={12} /> Available
                              </span>
                            )}
                          </td>
                          <td className="px-8 py-5">
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                               <motion.button 
                                 whileHover={{ scale: 1.1 }}
                                 whileTap={{ scale: 0.9 }}
                                 onClick={() => handleAddStock(item)}
                                 className="p-2 hover:bg-slate-200 rounded-lg text-emerald-600 hover:text-emerald-700 transition-colors"
                                 title="Simulate Factory Restock (+5)"
                               >
                                 <Plus size={16} />
                               </motion.button>
                               {role === 'Owner / Admin' && item.branch !== 'Naga Warehouse' && (
                                 <motion.button 
                                   whileHover={{ scale: 1.1 }}
                                   whileTap={{ scale: 0.9 }}
                                   onClick={() => handleAdminPushStock(item)}
                                   className="p-2 hover:bg-slate-200 rounded-lg text-blue-600 hover:text-blue-700 transition-colors"
                                   title="Dispatch from Warehouse (+5)"
                                 >
                                   <Truck size={16} />
                                 </motion.button>
                               )}
                               <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-900 transition-colors">
                                 <MoreVertical size={16} />
                               </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card Layout for Inventory */}
              <div className="md:hidden grid grid-cols-1 gap-4">
                {filteredInventory.map(item => {
                  const model = models.find(m => m.id === item.modelId);
                  const isLow = item.quantity <= item.lowStockThreshold;
                  return (
                    <div key={item.id} className="glass-panel p-6 rounded-3xl space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-slate-900">{model?.name}</h4>
                          <span className="text-[10px] font-bold uppercase text-slate-400">{model?.category}</span>
                        </div>
                        <span className={`text-2xl font-display font-bold ${isLow ? "text-red-500" : "text-slate-900"}`}>{item.quantity}</span>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                        <div className="flex items-center gap-2">
                          <Building2 size={14} className="text-slate-400" />
                          <span className="text-sm font-medium text-slate-600">{item.branch}</span>
                        </div>
                        <div className="flex gap-2">
                          <motion.button 
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleAddStock(item)}
                            className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-bold"
                          >
                            <Plus size={14} /> Factory
                          </motion.button>
                          {role === 'Owner / Admin' && item.branch !== 'Naga Warehouse' && (
                            <motion.button 
                              whileTap={{ scale: 0.95 }}
                              onClick={() => handleAdminPushStock(item)}
                              className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-xl text-xs font-bold"
                            >
                              <Truck size={14} /> Push
                            </motion.button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {view === 'requests' && (
             <motion.div key="req" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} className="space-y-10">
               <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                 {role !== 'Owner / Admin' && (
                   <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-2xl w-fit">
                      <button 
                        onClick={() => setRequestFilter('incoming')}
                        className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
                          requestFilter === 'incoming' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                        }`}
                      >
                        Incoming Stock
                      </button>
                      <button 
                        onClick={() => setRequestFilter('outgoing')}
                        className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
                          requestFilter === 'outgoing' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                        }`}
                      >
                        Sent Requests
                      </button>
                   </div>
                 )}
                 {role === 'Owner / Admin' && (
                   <h3 className="text-xl font-bold text-slate-800">All System Transfers</h3>
                 )}
                 <motion.button 
                   whileHover={{ scale: 1.02 }}
                   whileTap={{ scale: 0.98 }}
                   onClick={() => setIsRequestModalOpen(true)}
                   className="flex items-center justify-center gap-2 px-8 py-3.5 bg-orange-600 text-white rounded-2xl text-sm font-bold shadow-2xl shadow-orange-500/20 hover:bg-orange-700 transition-all"
                 >
                    <ArrowLeftRight size={18} /> New Request Form
                 </motion.button>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6 sm:gap-8">
                 {requests.filter(r => {
                   if (currentLocation === 'All') return true;
                   return r.requestingBranch === currentLocation || r.targetBranch === currentLocation;
                 }).map(req => {
                    const model = models.find(m => m.id === req.modelId);
                   return (
                     <div key={req.id} className="glass-panel p-8 rounded-3xl group hover:border-orange-200 transition-all">
                       <div className="flex justify-between items-start mb-6">
                         <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500">
                               <Truck size={24} />
                            </div>
                            <div>
                               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Request #{req.id}</p>
                               <h4 className="text-xl font-bold text-slate-900">{model?.name}</h4>
                            </div>
                         </div>
                         <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                           req.status === 'Pending' ? "bg-amber-100 text-amber-600" :
                           req.status === 'In-Transit' ? "bg-blue-100 text-blue-600" :
                           req.status === 'Received' ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-500"
                         }`}>
                           {req.status}
                         </div>
                       </div>

                       <div className="grid grid-cols-2 gap-6 p-6 bg-slate-50 rounded-2xl mb-8">
                         <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">From</p>
                            <p className="font-bold text-slate-800 flex items-center gap-2"><Building2 size={14} className="text-orange-500" /> {req.targetBranch}</p>
                         </div>
                         <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">To</p>
                            <p className="font-bold text-slate-800 flex items-center gap-2"><Building2 size={14} className="text-blue-500" /> {req.requestingBranch}</p>
                         </div>
                         <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Quantity</p>
                            <p className="font-bold text-slate-800">{req.quantity} Units</p>
                         </div>
                         <div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Requested</p>
                            <p className="font-bold text-slate-800">{req.dateRequested}</p>
                         </div>
                       </div>

                       <div className="mb-8 px-2">
                          <button 
                            onClick={() => navigateToBranchInventory(req.targetBranch, req.modelId)}
                            className="text-xs font-bold text-blue-600 flex items-center gap-2 hover:bg-blue-50 px-4 py-2.5 rounded-xl transition-all w-fit bg-blue-50/30"
                          >
                            <Eye size={14} /> View {req.targetBranch} Inventory for this Model
                          </button>
                       </div>

                       <div className="flex gap-4">
                         {req.status === 'Pending' && role === 'Owner / Admin' && (
                           <>
                              <motion.button 
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => updateRequestStatus(req.id, 'Approved')} 
                                className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-black transition-all shadow-lg"
                              >
                                APPROVE
                              </motion.button>
                              <motion.button 
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => updateRequestStatus(req.id, 'Rejected')} 
                                className="flex-1 py-3 glass-panel text-red-600 rounded-xl font-bold text-sm hover:bg-red-50 transition-all border-none shadow-sm"
                              >
                                REJECT
                              </motion.button>
                           </>
                         )}
                         {req.status === 'Approved' && (role === 'Owner / Admin' || (role.includes('Manager') && req.targetBranch === currentLocation)) && (
                            <motion.button 
                              whileHover={{ scale: 1.02 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => updateRequestStatus(req.id, 'In-Transit')} 
                              className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-500/20"
                            >
                              <Truck size={18} /> DISPATCH UNITS
                            </motion.button>
                         )}
                         {req.status === 'In-Transit' && (role === 'Owner / Admin' || (role.includes('Branch Manager') && req.requestingBranch === currentLocation)) && (
                           <button onClick={() => updateRequestStatus(req.id, 'Received')} className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold text-sm tracking-wide flex items-center justify-center gap-2">
                             <CheckCircle2 size={18} /> CONFIRM RECEIPT
                           </button>
                         )}
                         {req.status === 'Received' && (
                           <div className="flex-1 py-3 bg-emerald-50 text-emerald-600 rounded-xl font-bold text-sm flex items-center justify-center gap-2 border border-emerald-100 cursor-default">
                             <CheckCircle2 size={18} /> TRANSACTION COMPLETED
                           </div>
                         )}
                       </div>
                     </div>
                   );
                 })}
               </div>
             </motion.div>
          )}

          {view === 'history' && (
            <motion.div key="hist" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
              {/* Filter Section */}
              <div className="glass-panel p-6 rounded-3xl space-y-6">
                <div className="flex items-center gap-3 mb-2">
                   <Filter size={18} className="text-orange-500" />
                   <h3 className="font-bold text-slate-800">Transaction History Filters</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Type</label>
                    <select 
                      className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                      value={transactionTypeFilter}
                      onChange={(e) => setTransactionTypeFilter(e.target.value as any)}
                    >
                      <option value="All">All Types</option>
                      <option value="Stock-In">Stock-In</option>
                      <option value="Stock-Out">Stock-Out</option>
                      <option value="Unit Request">Unit Request</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">User Role</label>
                    <select 
                      className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                      value={transactionRoleFilter}
                      onChange={(e) => setTransactionRoleFilter(e.target.value as any)}
                    >
                      <option value="All">All Roles</option>
                      <option value="Owner / Admin">Owner / Admin</option>
                      <option value="Branch Manager (Bulan)">Branch Manager (Bulan)</option>
                      <option value="Branch Manager (Burabod)">Branch Manager (Burabod)</option>
                      <option value="Warehouse Manager (Naga)">Warehouse Manager (Naga)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Start Date</label>
                    <input 
                      type="date"
                      className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                      value={transactionDateStart}
                      onChange={(e) => setTransactionDateStart(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">End Date</label>
                    <input 
                      type="date"
                      className="w-full px-4 py-2.5 bg-white border border-slate-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                      value={transactionDateEnd}
                      onChange={(e) => setTransactionDateEnd(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Logs List */}
              <div className="space-y-4">
                <div className="flex items-center justify-between px-4">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{filteredTransactions.length} Log Entries Found</p>
                  <button 
                    onClick={() => {
                      setTransactionTypeFilter('All');
                      setTransactionRoleFilter('All');
                      setTransactionDateStart('');
                      setTransactionDateEnd('');
                    }}
                    className="text-[10px] font-bold text-orange-600 uppercase hover:underline"
                  >
                    Reset Filters
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <AnimatePresence mode="popLayout">
                    {filteredTransactions.length > 0 ? (
                      filteredTransactions.map((t) => {
                        const model = models.find(m => m.id === t.modelId);
                        return (
                          <motion.div 
                            key={t.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between group hover:shadow-lg hover:shadow-slate-200/40 transition-all cursor-default"
                          >
                            <div className="flex items-center gap-5">
                              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner ${
                                t.type === 'Stock-In' ? 'bg-emerald-50 text-emerald-600' : 
                                t.type === 'Stock-Out' ? 'bg-amber-50 text-amber-600' : 
                                'bg-blue-50 text-blue-600'
                              }`}>
                                {t.type === 'Stock-In' ? <ArrowUpCircle size={24} /> : 
                                 t.type === 'Stock-Out' ? <ArrowDownCircle size={24} /> : 
                                 <ArrowLeftRight size={24} />}
                              </div>
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md ${
                                    t.type === 'Stock-In' ? 'bg-emerald-100 text-emerald-700' : 
                                    t.type === 'Stock-Out' ? 'bg-amber-100 text-amber-700' : 
                                    'bg-blue-100 text-blue-700'
                                  }`}>
                                    {t.type}
                                  </span>
                                  <span className="text-xs font-bold text-slate-800">{model?.name}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                                    <UserCircle size={14} className="text-slate-400" />
                                    {t.user}
                                  </div>
                                  <div className="text-[11px] text-slate-300">•</div>
                                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                                    <Building2 size={14} className="text-slate-400" />
                                    {t.branch}
                                  </div>
                                  <div className="text-[11px] text-slate-300">•</div>
                                  <div className="text-[11px] font-bold text-slate-600">Qty: {t.quantity}</div>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-[13px] font-mono text-slate-800 font-bold mb-1">{t.date}</p>
                              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">{t.role.split(' (')[0]}</p>
                            </div>
                          </motion.div>
                        );
                      })
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        className="py-20 text-center space-y-4 glass-panel rounded-3xl"
                      >
                        <Search size={48} className="mx-auto text-slate-200" />
                        <h4 className="font-bold text-slate-400 uppercase tracking-widest">No transactions match your filters</h4>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'users' && (
             <motion.div key="users" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
               <div className="glass-panel p-20 text-center rounded-[3rem] space-y-4">
                  <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center mx-auto text-slate-400">
                    <Users size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">User Management Portal</h3>
                  <p className="text-slate-500 max-w-md mx-auto">Manage branch staff accounts, assign operational roles, and audit access logs from this central dashboard.</p>
                  <button onClick={() => showToast("User management is restricted in the preview.")} className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold text-sm shadow-xl shadow-slate-900/10 hover:bg-black transition-all">Add New Staff Account</button>
               </div>
             </motion.div>
          )}

          {view === 'reports' && (
             <motion.div key="reports" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
               <div className="glass-panel p-20 text-center rounded-[3rem] space-y-4">
                  <div className="w-20 h-20 bg-orange-50 rounded-3xl flex items-center justify-center mx-auto text-[#f05a28]">
                    <BarChart3 size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Analytics & Lifecycle Reports</h3>
                  <p className="text-slate-500 max-w-md mx-auto">Generate comprehensive analytics on stock turnover, branch sales performance, and logistics efficiency.</p>
                  <button onClick={() => showToast("Generating PDF report...")} className="px-8 py-3 bg-[#f05a28] text-white rounded-2xl font-bold text-sm shadow-xl shadow-orange-500/10 hover:bg-[#d44c1d] transition-all">Download Performance Audit</button>
               </div>
             </motion.div>
          )}

          {view === 'landing-page' && (
             <motion.div key="landing-page" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                 {/* Left Column: Form Editor */}
                 <div className="lg:col-span-7 space-y-6">
                   <div className="glass-panel p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-xl space-y-6">
                     <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                        <div className="w-12 h-12 bg-[#f05a28]/10 rounded-2xl flex items-center justify-center text-[#f05a28]">
                          <Globe size={24} />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-slate-800">Landing Content Editor</h3>
                          <p className="text-xs text-slate-500 font-medium">Update messaging & branding of the public showroom screen</p>
                        </div>
                     </div>

                     <div className="space-y-4">
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                         <div>
                           <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Headline (Top Line)</label>
                           <input 
                             type="text" 
                             className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                             value={landingSettings.title1}
                             onChange={(e) => handleUpdateLandingSettings({ ...landingSettings, title1: e.target.value })}
                           />
                         </div>
                         <div>
                           <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Headline (Highlight Line)</label>
                           <input 
                             type="text" 
                             className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                             value={landingSettings.title2}
                             onChange={(e) => handleUpdateLandingSettings({ ...landingSettings, title2: e.target.value })}
                           />
                         </div>
                       </div>

                       <div>
                         <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Showcase Description</label>
                         <textarea 
                           className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-orange-500/20 min-h-[80px]"
                           value={landingSettings.description}
                           onChange={(e) => handleUpdateLandingSettings({ ...landingSettings, description: e.target.value })}
                         />
                       </div>

                       <div className="space-y-3">
                         <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Key Highlighting Points (Bullets)</label>
                         {landingSettings.bullets.map((bullet: string, i: number) => (
                           <div key={i} className="flex items-center gap-3">
                             <span className="w-5 h-5 rounded-lg bg-orange-100 text-[#f05a28] flex items-center justify-center text-[10px] font-black">{i + 1}</span>
                             <input 
                               type="text" 
                               className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                               value={bullet}
                               onChange={(e) => {
                                 const updatedBullets = [...landingSettings.bullets];
                                 updatedBullets[i] = e.target.value;
                                 handleUpdateLandingSettings({ ...landingSettings, bullets: updatedBullets });
                               }}
                             />
                           </div>
                         ))}
                       </div>
                     </div>
                   </div>

                   {/* Background Image Selection Panel */}
                   <div className="glass-panel p-8 rounded-[2.5rem] bg-white border border-slate-100 shadow-xl space-y-6">
                     <div className="flex items-center justify-between">
                       <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
                         <Image size={16} className="text-[#f05a28]" /> Showcase Hero Background Image
                       </h4>
                       <span className="text-[10px] bg-slate-100 px-2 py-1 rounded font-bold text-slate-500">ADMIN CONTROL</span>
                     </div>

                     {/* Preselected Thumbnails */}
                     <div>
                       <p className="text-xs text-slate-500 font-medium mb-3">Select from high-quality curated collection:</p>
                       <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                         {[
                           {
                             name: 'Urban Ride',
                             url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800'
                           },
                           {
                             name: 'Roadster',
                             url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800'
                           },
                           {
                             name: 'Sleek Red',
                             url: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=800'
                           },
                           {
                             name: 'Sunset Cruise',
                             url: 'https://images.unsplash.com/photo-1571068316341-2f27493fa9b4?auto=format&fit=crop&q=80&w=800'
                           },
                           {
                             name: 'City Commuter',
                             url: 'https://images.unsplash.com/photo-1507036066871-b7e8032b3dea?auto=format&fit=crop&q=80&w=800'
                           }
                         ].map((item) => {
                           const isSelected = landingSettings.imageUrl === item.url;
                           return (
                             <button
                               key={item.name}
                               onClick={() => handleUpdateLandingSettings({ ...landingSettings, imageUrl: item.url })}
                               className={`group relative h-20 rounded-2xl overflow-hidden border-2 transition-all flex flex-col justify-end text-left p-1.5 ${
                                 isSelected ? 'border-[#f05a28] ring-4 ring-orange-500/10' : 'border-slate-100 hover:border-slate-300'
                               }`}
                             >
                               <img 
                                 src={item.url} 
                                 alt={item.name} 
                                 className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" 
                                 referrerPolicy="no-referrer"
                               />
                               <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/30 to-transparent" />
                               <span className="relative z-10 text-[9px] font-black text-white uppercase tracking-wider truncate w-full">{item.name}</span>
                               {isSelected && (
                                 <div className="absolute top-1 right-1 bg-[#f05a28] p-0.5 rounded-full text-white">
                                   <CheckCircle2 size={10} />
                                 </div>
                               )}
                             </button>
                           );
                         })}
                       </div>
                     </div>

                     {/* Custom Image Upload / Insertion Box */}
                     <div className="space-y-3 mb-6">
                       <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">Upload or Insert Custom Image</label>
                       <div className="border border-dashed border-slate-200 hover:border-[#f05a28] rounded-2xl p-6 bg-slate-50/50 hover:bg-orange-50/5 transition-all flex flex-col items-center justify-center text-center relative cursor-pointer min-h-[140px] group">
                         <input 
                           type="file" 
                           accept="image/*" 
                           onChange={(e) => {
                             const file = e.target.files?.[0];
                             if (file) {
                               const reader = new FileReader();
                               reader.onload = (event) => {
                                 if (event.target?.result) {
                                   handleUpdateLandingSettings({ ...landingSettings, imageUrl: event.target.result as string });
                                   showToast("Custom image uploaded and configured!", "success");
                                 }
                               };
                               reader.readAsDataURL(file);
                             }
                           }}
                           className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                         />
                         <div className="w-12 h-12 bg-orange-100/80 rounded-full flex items-center justify-center text-[#f05a28] mb-3 group-hover:scale-110 group-hover:bg-[#f05a28] group-hover:text-white transition-all duration-300">
                           <ImagePlus size={20} />
                         </div>
                         <div>
                           <span className="text-xs font-bold text-slate-700">Choose or Drag Image File</span>
                           <p className="text-[10px] text-slate-400 mt-1">Accepts PNG, JPG, JPEG, WEBP or GIF formats</p>
                         </div>

                         {landingSettings.imageUrl && landingSettings.imageUrl.startsWith('data:') && (
                           <div className="mt-4 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#f05a28]/10 text-[#f05a28] font-bold text-[10px] z-20">
                             <span className="truncate max-w-[150px]">✓ Custom Image Loaded</span>
                             <button 
                               type="button"
                               onClick={(e) => {
                                 e.stopPropagation();
                                 e.preventDefault();
                                 handleUpdateLandingSettings({ ...landingSettings, imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800' });
                                 showToast("Default image restored");
                               }}
                               className="w-4 h-4 rounded-full bg-[#f05a28] text-white flex items-center justify-center text-[10px] hover:bg-orange-700 font-bold"
                             >
                               ×
                             </button>
                           </div>
                         )}
                       </div>
                     </div>

                     {/* Custom Image Input */}
                     <div className="space-y-4">
                       <div>
                         <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Or paste Custom Image URL</label>
                         <div className="flex gap-2">
                           <input 
                             type="url" 
                             placeholder="https://images.unsplash.com/... or other web address"
                             className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                             value={landingSettings.imageUrl}
                             onChange={(e) => handleUpdateLandingSettings({ ...landingSettings, imageUrl: e.target.value })}
                           />
                           <button 
                             onClick={() => {
                               handleUpdateLandingSettings({
                                 title1: 'Premium E-Bikes,',
                                 title2: 'for everyone.',
                                 description: 'Explore the latest Fidelo E-Bikes and parts. Your journey to sustainable mobility starts here.',
                                 imageUrl: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800',
                                 bullets: [
                                   'Wide range of premium E-Bikes and Scooters',
                                   'High-quality spare parts and accessories',
                                   'Locate our store branches in Sorsogon & Naga',
                                   'Exclusive customer deals and promotions'
                                 ]
                               });
                               showToast("Landing settings reset to defaults!", "success");
                             }}
                             className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all shrink-0"
                           >
                             Reset Defaults
                           </button>
                         </div>
                       </div>
                       <p className="text-[10px] text-slate-400">The selected background is set instantly. Sign out of your account to see the public screen entrance background update completely.</p>
                     </div>
                   </div>
                 </div>

                 {/* Right Column: Live Companion Preview Mockup */}
                 <div className="lg:col-span-5">
                   <div className="sticky top-6 space-y-4">
                     <div className="flex items-center justify-between px-2">
                       <h4 className="text-xs font-black text-slate-600 uppercase tracking-[0.2em]">Live Showroom Preview</h4>
                       <span className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-bold uppercase">
                         <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Synchronized
                       </span>
                     </div>

                     <div className="bg-slate-900 rounded-[3rem] p-4 shadow-2xl border border-slate-800">
                       {/* Mock Chrome Header decoration */}
                       <div className="flex items-center gap-1.5 pb-3 px-3 border-b border-slate-800 mb-4">
                         <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                         <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                         <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                         <span className="text-[9px] font-mono text-slate-600 ml-4">fidelo-entrance-preview.local</span>
                       </div>

                       {/* Login screen layout emulation */}
                       <div className="aspect-[4/5] rounded-[2rem] overflow-hidden flex shadow-inner relative bg-slate-950">
                         {/* Mock left segment */}
                         <div 
                           className="w-full h-full p-6 text-white flex flex-col justify-between relative overflow-hidden transition-all duration-700"
                           style={{
                             backgroundImage: `linear-gradient(to bottom, rgba(11, 26, 32, 0.94), rgba(11, 26, 32, 0.88)), url("${landingSettings.imageUrl || ''}")`,
                             backgroundSize: 'cover',
                             backgroundPosition: 'center',
                           }}
                         >
                           {/* Background design elements */}
                           <div className="absolute top-0 right-0 w-32 h-32 bg-[#f05a28]/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                           <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#f05a28]/5 rounded-full -ml-16 -mb-16 blur-2xl" />

                           <div className="relative z-10 flex flex-col justify-between h-full">
                             <div>
                               <div className="flex items-center gap-1.5 mb-6">
                                 <FideloLogo size={24} />
                                 <span className="font-display font-bold text-xs tracking-tight">FIDELO</span>
                               </div>

                               <h2 className="text-base font-display font-black leading-tight mb-2">
                                 {landingSettings.title1}<br />
                                 <span className="text-orange-400">{landingSettings.title2}</span>
                               </h2>

                               <p className="text-[10px] text-slate-300 leading-relaxed mb-4 max-w-xs block opacity-90 font-medium">
                                 {landingSettings.description}
                               </p>

                               <ul className="space-y-1.5 mb-4">
                                 {landingSettings.bullets.map((text: string, i: number) => (
                                   <li key={i} className="flex items-center gap-2 text-[8px] font-semibold">
                                     <div className="w-3.5 h-3.5 rounded-full bg-orange-500/15 flex items-center justify-center text-orange-400 shrink-0">
                                       <CheckCircle2 size={8} />
                                     </div>
                                     <span className="text-slate-200 truncate">{text}</span>
                                   </li>
                                 ))}
                               </ul>
                             </div>

                             <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10 mt-auto">
                               {['Bulan', 'Burabod', 'Naga Warehouse'].map(branch => (
                                 <span key={branch} className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[6px] font-bold uppercase tracking-wider flex items-center gap-1">
                                   <span className="w-0.5 h-0.5 bg-[#f05a28] rounded-full" />
                                   {branch}
                                 </span>
                               ))}
                             </div>
                           </div>
                         </div>
                       </div>
                     </div>

                     <div className="bg-orange-50 border border-orange-100 p-5 rounded-2xl flex items-start gap-3">
                       <AlertCircle size={16} className="text-orange-600 shrink-0 mt-0.5" />
                       <div className="text-xs font-semibold text-orange-850">
                         <p className="font-bold">Persistent Storage Activated</p>
                         <p className="text-[11px] text-orange-700/85 mt-1 font-medium font-sans">
                           The storefront uses relative image formatting to maximize page performance. Rest assured that all changes are fully responsive and persistent across updates!
                         </p>
                       </div>
                     </div>
                   </div>
                 </div>
               </div>
             </motion.div>
          )}
        </AnimatePresence>

        {/* Global Modal & Toast Layer */}
        <AnimatePresence>
          {toast && (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 font-bold text-sm ${
                toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
              }`}
            >
              {toast.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
              {toast.message}
            </motion.div>
          )}

          {isStockModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsStockModalOpen(false)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative bg-white w-full max-w-lg rounded-[2.5rem] p-10 shadow-2xl">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Inbound Stock Registration</h3>
                <form onSubmit={handleUpdateStock} className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">Branch Destination</label>
                    <select name="branch" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none">
                      <option value="Bulan">Bulan Branch</option>
                      <option value="Burabod">Burabod Branch</option>
                      <option value="Naga Warehouse">Naga Warehouse</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">Select Product Model</label>
                    <select name="modelId" required className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none">
                      {models.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-widest mb-2">Arrival Quantity</label>
                    <input name="quantity" type="number" required min="1" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" placeholder="e.g. 10" />
                  </div>
                  <div className="flex gap-4 pt-4">
                    <button type="button" onClick={() => setIsStockModalOpen(false)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold text-sm">Cancel</button>
                    <button type="submit" className="flex-1 py-4 bg-orange-600 text-white rounded-2xl font-bold text-sm shadow-xl shadow-orange-600/20">Register Stock</button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}

          {isFilterModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsFilterModalOpen(false)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative bg-white w-full max-w-sm rounded-[2.5rem] p-10 shadow-2xl">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Inventory Filters</h3>
                <div className="space-y-6">
                   <div>
                     <p className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-3">Filter by Category</p>
                     <div className="flex flex-wrap gap-2">
                       {['All', 'Electric Scooter', 'Standard E-Bike', 'Cargo', 'Battery'].map(c => (
                         <button 
                           key={c} 
                           onClick={() => {
                             setCategoryFilter(c as any);
                             setIsFilterModalOpen(false);
                           }}
                           className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
                             categoryFilter === c ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                           }`}
                         >
                           {c}
                         </button>
                       ))}
                     </div>
                   </div>
                   <div>
                     <p className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-3">Stock Condition</p>
                     <div className="flex flex-col gap-2">
                       {['All', 'In Stock', 'Low Stock', 'Out of Stock'].map(f => (
                         <button 
                           key={f} 
                           onClick={() => {
                             setStatusFilter(f as any);
                             setIsFilterModalOpen(false);
                           }}
                           className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                             statusFilter === f ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                           }`}
                         >
                           {f}
                         </button>
                       ))}
                     </div>
                   </div>
                   <button onClick={() => setIsFilterModalOpen(false)} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-sm mt-4">Close Filters</button>
                </div>
              </motion.div>
            </div>
          )}

          {isRequestModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                onClick={() => setIsRequestModalOpen(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-white w-full max-w-lg rounded-[2rem] overflow-hidden shadow-2xl"
              >
                <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">New Unit Request</h3>
                    <p className="text-xs text-slate-500 font-medium">Request stock from Naga City Warehouse</p>
                  </div>
                  <button onClick={() => setIsRequestModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-xl transition-colors">
                    <X size={20} className="text-slate-400" />
                  </button>
                </div>
                
                <form onSubmit={handleCreateRequest} className="p-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Request From</label>
                      <select 
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 font-bold"
                        value={newRequestData.targetBranch}
                        onChange={e => setNewRequestData({...newRequestData, targetBranch: e.target.value as BranchLocation})}
                      >
                        {['Bulan', 'Burabod', 'Naga Warehouse'].filter(b => b !== currentLocation).map(b => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Select E-Bike Model</label>
                      <select 
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                        value={newRequestData.modelId}
                        onChange={e => setNewRequestData({...newRequestData, modelId: e.target.value})}
                      >
                        {models.filter(m => m.category !== 'Spare Part').map(m => {
                          const targetStock = inventory.find(i => i.modelId === m.id && i.branch === newRequestData.targetBranch)?.quantity || 0;
                          return (
                            <option key={m.id} value={m.id}>
                              {m.name} ({targetStock} in stock)
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Quantity Required</label>
                    <input 
                      type="number" 
                      min="1" 
                      max={
                        inventory.find(i => i.modelId === newRequestData.modelId && i.branch === newRequestData.targetBranch)?.quantity || 1
                      }
                      required
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 font-mono"
                      value={newRequestData.quantity}
                      onChange={e => setNewRequestData({...newRequestData, quantity: parseInt(e.target.value) || 1})}
                    />
                    <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold">Limit: Currently available stock at target branch</p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Reason for Request</label>
                    <textarea 
                      placeholder="e.g. For customer pre-order #452"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 min-h-[100px]"
                      value={newRequestData.reason}
                      onChange={e => setNewRequestData({...newRequestData, reason: e.target.value})}
                    />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button type="button" onClick={() => setIsRequestModalOpen(false)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold text-sm hover:bg-slate-200 transition-all">Cancel</button>
                    <button type="submit" className="flex-1 py-4 bg-orange-600 text-white rounded-2xl font-bold text-sm shadow-xl shadow-orange-600/20 hover:bg-orange-700 transition-all">Submit Request</button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}

          {isProductModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                onClick={() => setIsProductModalOpen(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl"
              >
                <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                    <p className="text-xs text-slate-500 font-medium">Update catalog information and product photos</p>
                  </div>
                  <button onClick={() => setIsProductModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-xl transition-colors">
                    <X size={20} className="text-slate-400" />
                  </button>
                </div>
                
                <form onSubmit={handleSaveProduct} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Product Name</label>
                        <input 
                          type="text" 
                          required
                          className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 font-bold"
                          value={productFormData.name}
                          onChange={e => setProductFormData({...productFormData, name: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Category</label>
                        <select 
                          className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                          value={productFormData.category}
                          onChange={e => setProductFormData({...productFormData, category: e.target.value as any})}
                        >
                          {[
                            'Electric Scooter', 'High Power', 'City Rider', 'Premium', 
                            'Battery', 'Frame', 'Brakes', 'Cargo', 'Mountain', 'City', 'Folding', 'Spare Part'
                          ].map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Price (₱)</label>
                        <input 
                          type="number" 
                          required
                          className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 font-mono font-bold text-lg"
                          value={productFormData.price}
                          onChange={e => setProductFormData({...productFormData, price: parseInt(e.target.value) || 0})}
                        />
                      </div>
                    </div>

                    <div className="space-y-4">
                       <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Product Image</label>
                       <div className="flex flex-col items-center gap-4 p-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] hover:border-orange-500/30 transition-all relative">
                          <div className="w-32 h-32 rounded-3xl bg-white shadow-inner flex items-center justify-center overflow-hidden border border-slate-100">
                             {productFormData.imageUrl ? (
                                <img src={productFormData.imageUrl} className="w-full h-full object-cover" />
                             ) : (
                                <div className="text-slate-200"><Bike size={48} /></div>
                             )}
                          </div>
                          <div className="text-center">
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Upload Photo</p>
                             <input 
                               type="file" 
                               accept="image/*" 
                               onChange={handleProductImageUpload} 
                               className="absolute inset-0 opacity-0 cursor-pointer" 
                             />
                             <button type="button" className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-bold text-slate-600 hover:bg-slate-50 whitespace-nowrap">
                                Browse Files
                             </button>
                          </div>
                       </div>
                       <p className="text-[9px] text-slate-400 font-medium text-center uppercase tracking-widest">Recommended: Transparent PNG or Clean Background</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Specifications</label>
                    <textarea 
                      placeholder="e.g. 500W Motor, 48V 20Ah Battery, 45km/h Max Speed"
                      className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 min-h-[80px]"
                      value={productFormData.specifications}
                      onChange={e => setProductFormData({...productFormData, specifications: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Full Description</label>
                    <textarea 
                      placeholder="Describe the product features..."
                      className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 min-h-[100px]"
                      value={productFormData.description}
                      onChange={e => setProductFormData({...productFormData, description: e.target.value})}
                    />
                  </div>

                  {editingProduct && (
                    <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-3">
                      <div className="flex justify-between items-center pr-1">
                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest leading-none">30-Day Stock Quantity Trend</label>
                          <p className="text-[10px] text-slate-400 font-medium mt-1">Aggregate inventory level changes across Sorsogon & Naga branches</p>
                        </div>
                        <div className="px-2.5 py-1 bg-orange-100/80 text-[#f05a28] rounded-xl text-[10px] font-black tracking-wider uppercase">
                          Current Stock: {inventory.filter(item => item.modelId === editingProduct.id).reduce((sum, item) => sum + item.quantity, 0)} units
                        </div>
                      </div>
                      
                      <div className="h-40 w-full bg-white border border-slate-100 rounded-xl p-3 shadow-inner">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={getProductStockTrend(editingProduct.id, inventory.filter(item => item.modelId === editingProduct.id).reduce((sum, item) => sum + item.quantity, 0))} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis 
                              dataKey="date" 
                              tickLine={false} 
                              axisLine={false} 
                              tick={{ fill: '#94a3b8', fontSize: 9, fontWeight: 500 }}
                            />
                            <YAxis 
                              tickLine={false} 
                              axisLine={false} 
                              tick={{ fill: '#94a3b8', fontSize: 9, fontWeight: 500 }}
                            />
                            <Tooltip 
                              contentStyle={{ 
                                backgroundColor: '#1e293b', 
                                border: 'none', 
                                borderRadius: '12px', 
                                fontSize: '10px',
                                color: '#fff',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                              }} 
                              labelStyle={{ color: '#94a3b8', fontWeight: 600, marginBottom: '2px' }}
                            />
                            <Line 
                              type="monotone" 
                              dataKey="stock" 
                              stroke="#f05a28" 
                              strokeWidth={2.5} 
                              dot={{ r: 0 }} 
                              activeDot={{ r: 4, strokeWidth: 0, fill: '#f05a28' }} 
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4 pt-4 sticky bottom-0 bg-white pb-2">
                    <button type="button" onClick={() => setIsProductModalOpen(false)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-[1.5rem] font-bold text-sm hover:bg-slate-200 transition-all font-display">Cancel</button>
                    <button type="submit" className="flex-2 py-4 bg-[#f05a28] text-white rounded-[1.5rem] font-bold text-sm shadow-xl shadow-orange-500/20 hover:bg-[#d44c1d] transition-all font-display">
                      {editingProduct ? 'Save Changes' : 'Create Product'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Application Modal */}
        <AnimatePresence>
          {isApplicationModalOpen && selectedModelForBuy && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                onClick={() => setIsApplicationModalOpen(false)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-white w-full max-w-xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col"
              >
                <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-orange-600/10 flex items-center justify-center text-orange-600">
                      <ShoppingBag size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-800">Purchase Application</h3>
                      <p className="text-xs text-slate-500 font-medium">Model: {selectedModelForBuy.name}</p>
                    </div>
                  </div>
                  <button onClick={() => setIsApplicationModalOpen(false)} className="p-2 hover:bg-slate-200 rounded-xl transition-colors">
                    <X size={20} className="text-slate-400" />
                  </button>
                </div>

                <form onSubmit={handleApplicationSubmit} className="p-8 space-y-6">
                  <div className="bg-orange-50 border border-orange-100 p-6 rounded-[1.5rem] mb-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-[10px] font-black text-orange-400 uppercase tracking-widest mb-1">Total Amount</p>
                        <p className="text-2xl font-black text-slate-900 font-mono">₱{selectedModelForBuy.price.toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] font-black text-orange-400 uppercase tracking-widest mb-1">Availability</p>
                        <span className="px-3 py-1 bg-emerald-500 text-white text-[10px] font-bold rounded-full">INSTANT APPROVAL</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Full Name</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 font-bold"
                        placeholder="Juana Dela Cruz"
                        value={applicationFormData.customerName}
                        onChange={e => setApplicationFormData({...applicationFormData, customerName: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Mobile Number</label>
                      <input 
                        type="tel" 
                        required
                        className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 font-bold"
                        placeholder="0917 000 0000"
                        value={applicationFormData.customerPhone}
                        onChange={e => setApplicationFormData({...applicationFormData, customerPhone: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                    <AlertCircle size={16} className="text-slate-400 mt-0.5" />
                    <p className="text-[10px] text-slate-500 leading-relaxed font-medium">By submitting this application, you agree to our terms and conditions. A store representative will contact you for verification.</p>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button type="button" onClick={() => setIsApplicationModalOpen(false)} className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-[1.5rem] font-bold text-sm hover:bg-slate-200 transition-all">Back</button>
                    <button type="submit" className="flex-2 py-4 bg-orange-600 text-white rounded-[1.5rem] font-bold text-sm shadow-xl shadow-orange-600/20 hover:bg-orange-700 transition-all">Submit Application</button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Reference / Success Modal */}
        <AnimatePresence>
          {lastSubmittedApplication && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                onClick={() => setLastSubmittedApplication(null)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                className="relative bg-white w-full max-w-lg rounded-[3rem] overflow-hidden shadow-2xl p-10 text-center"
              >
                <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                  <CheckCircle2 size={48} />
                </div>
                
                <h3 className="text-3xl font-black text-slate-900 mb-2">Application Success!</h3>
                <p className="text-slate-500 font-medium mb-10 px-6">Your purchase application has been successfully transmitted to our store.</p>
                
                <div className="bg-slate-50 border border-slate-100 rounded-[2rem] p-8 mb-8 relative group">
                  <div className="absolute top-4 right-4">
                     <ClipboardList size={20} className="text-slate-200 group-hover:text-orange-500 transition-colors" />
                  </div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Your Reference Number</p>
                  <p className="text-4xl font-black text-orange-600 font-mono tracking-tighter">{lastSubmittedApplication.referenceNumber}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => window.print()}
                    className="flex items-center justify-center gap-2 py-4 bg-slate-900 text-white rounded-[1.5rem] font-bold text-sm hover:bg-black transition-all shadow-lg"
                  >
                    <Printer size={18} /> Print Form
                  </button>
                  <button 
                    onClick={() => setLastSubmittedApplication(null)}
                    className="py-4 bg-slate-100 text-slate-600 rounded-[1.5rem] font-bold text-sm hover:bg-slate-200 transition-all"
                  >
                    Close & Finish
                  </button>
                </div>

                <p className="mt-8 text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">
                  Please keep this reference number to track your application. <br />
                  Call us at <span className="text-[#f05a28]">(+63) 123-456-7890</span>
                </p>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function DashboardCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();
  
  const days = daysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDay = firstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());
  
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));

  return (
    <section className="glass-panel p-8 rounded-3xl relative overflow-hidden">
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div>
          <h3 className="text-xl font-bold flex items-center gap-3">
             <div className="w-10 h-10 rounded-2xl bg-orange-600/10 flex items-center justify-center text-orange-600">
                <Calendar size={20} />
             </div>
             Store Calendar
          </h3>
          <p className="text-xs font-medium text-slate-500 mt-1">Manage events and stock sync schedules</p>
        </div>
        <div className="flex items-center gap-4">
           <span className="text-sm font-bold text-slate-900">{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</span>
           <div className="flex bg-slate-100 p-1 rounded-xl">
             <button onClick={prevMonth} className="p-2 hover:bg-white rounded-lg transition-all shadow-sm"><ChevronLeft size={16} /></button>
             <button onClick={nextMonth} className="p-2 hover:bg-white rounded-lg transition-all shadow-sm"><ChevronRight size={16} /></button>
           </div>
        </div>
      </div>

      <div className="relative z-10">
        <div className="grid grid-cols-7 mb-4">
          {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
            <div key={`${day}-${i}`} className="text-[10px] font-black text-slate-400 text-center uppercase tracking-widest">{day}</div>
          ))}
        </div>
        
        <div className="grid grid-cols-7 gap-2">
          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square"></div>
          ))}
          {Array.from({ length: days }).map((_, i) => {
            const day = i + 1;
            const isToday = day === new Date().getDate() && 
                            currentDate.getMonth() === new Date().getMonth() && 
                            currentDate.getFullYear() === new Date().getFullYear();
            
            return (
              <div 
                key={day} 
                className={`aspect-square flex items-center justify-center text-xs font-bold rounded-xl transition-all cursor-pointer
                  ${isToday ? 'bg-orange-600 text-white shadow-lg shadow-orange-600/30' : 'text-slate-600 hover:bg-slate-50 hover:text-orange-600'}
                `}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
         <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3 mb-2">
               <div className="w-2 h-2 rounded-full bg-orange-500" />
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">09:00 AM - Naga Hub</span>
            </div>
            <p className="text-xs font-bold text-slate-800">Weekly Inventory Sync</p>
         </div>
         <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3 mb-2">
               <div className="w-2 h-2 rounded-full bg-blue-500" />
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">02:30 PM - Bulan</span>
            </div>
            <p className="text-xs font-bold text-slate-800">New Stock Arrival</p>
         </div>
      </div>
    </section>
  );
}

function NavItem({ active, onClick, icon, label, badge }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string, badge?: number }) {
  return (
    <button 
      onClick={onClick}
      className={`group flex items-center gap-3 px-4 py-3 rounded-2xl text-[13px] font-bold transition-all relative ${
        active 
          ? 'bg-orange-600 text-white shadow-xl shadow-orange-600/30' 
          : 'text-slate-400 hover:bg-slate-800/40 hover:text-white'
      }`}
    >
      <span className={`${active ? 'text-white' : 'text-slate-600 group-hover:text-orange-400'} transition-colors`}>{icon}</span>
      <span className="truncate tracking-wide">{label}</span>
      {badge ? (
        <span className={`ml-auto w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${
          active ? 'bg-white text-orange-600' : 'bg-[#1e293b] text-orange-500 border border-orange-500/20 shadow-inner'
        }`}>
          {badge}
        </span>
      ) : active && <ChevronRight size={14} className="ml-auto opacity-50" />}
      
      {active && (
        <motion.div 
          layoutId="nav-active-pill"
          className="absolute -left-4 w-1 h-6 bg-orange-400 rounded-r-full"
          initial={false}
        />
      )}
    </button>
  );
}

function StatCard({ label, value, subtext, color, alert }: { label: string, value: string | number, subtext: string, color: string, alert?: boolean }) {
  return (
    <div className={`glass-panel p-8 rounded-[2.5rem] flex flex-col items-center justify-center text-center hover:border-slate-300 transition-all ${alert ? "ring-2 ring-red-500/10" : ""}`}>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">{label}</p>
      <h4 className="text-5xl font-display font-bold text-slate-900 leading-none mb-6">{value}</h4>
      <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
        color === 'orange' ? 'bg-orange-50 text-orange-600' :
        color === 'blue' ? 'bg-blue-50 text-blue-600' :
        color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
        'bg-amber-50 text-amber-600'
      }`}>
        {subtext}
      </div>
    </div>
  );
}

function BranchProgress({ name, current, max, color }: { name: string, current: number, max: number, color: string }) {
  const percentage = Math.min((current / max) * 100, 100);
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
        <span className="text-sm font-bold text-slate-700">{name}</span>
        <span className="text-xs font-mono text-slate-500">{current} / {max} Units</span>
      </div>
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          className={`h-full ${color}`}
        />
      </div>
    </div>
  );
}

function ActivityItem({ type, branch, qty, model, time }: { type: 'in' | 'out' | 'req', branch: string, qty: string, model: string, time: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
        type === 'in' ? "bg-emerald-500/10 text-emerald-600" :
        type === 'out' ? "bg-blue-500/10 text-blue-600" : "bg-orange-500/10 text-orange-600"
      }`}>
        {type === 'in' ? <ArrowDownCircle size={16} /> :
         type === 'out' ? <ArrowUpCircle size={16} /> : <ArrowLeftRight size={16} />}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-bold text-slate-800 truncate mb-0.5">
          {type === 'in' ? '+' : type === 'out' ? '-' : ''}{qty} {model} at {branch}
        </p>
        <div className="flex items-center gap-2">
           <span className="text-[10px] font-bold uppercase text-slate-400 tracking-tighter">
             {type === 'in' ? 'Stock-In' : type === 'out' ? 'Stock-Out' : 'Unit Request'}
           </span>
           <span className="text-[10px] text-slate-300">•</span>
           <span className="text-[10px] text-slate-400 flex items-center gap-1"><Clock size={10} /> {time}</span>
        </div>
      </div>
    </div>
  );
}

