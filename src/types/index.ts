// User & Authentication
export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  tenantId?: string
  createdAt: string
  updatedAt: string
}

export enum UserRole {
  ADMIN = 'admin',
  CONSULTANT = 'consultant',
  ENTREPRENEUR = 'entrepreneur',
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

// Tenant (Mandant)
export interface Tenant {
  id: string
  name: string
  type: 'consultant' | 'enterprise'
  settings: TenantSettings
  createdAt: string
  updatedAt: string
}

export interface TenantSettings {
  branding?: {
    logo?: string
    primaryColor?: string
    secondaryColor?: string
  }
  features?: string[]
}

// Company (Unternehmen)
export interface Company {
  id: string
  tenantId: string
  name: string
  industry: string
  foundedYear: number
  employees: number
  location: string
  description?: string
  createdAt: string
  updatedAt: string
}

// Financial Year (Finanzjahr)
export interface FinancialYear {
  id: string
  companyId: string
  year: number
  revenue: number
  ebitda: number
  ebit: number
  netIncome: number
  totalAssets: number
  totalLiabilities: number
  equity: number
  isActual: boolean
  createdAt: string
  updatedAt: string
}

// Valuation
export interface Valuation {
  id: string
  companyId: string
  createdBy: string
  method: ValuationMethod
  parameters: Record<string, any>
  result: ValuationResult
  status: 'draft' | 'completed' | 'archived'
  createdAt: string
  updatedAt: string
}

export enum ValuationMethod {
  EBITDA_MULTIPLE = 'ebitda_multiple',
  DCF = 'dcf',
  EARNINGS_VALUE = 'earnings_value',
  ASSET_VALUE = 'asset_value',
  PRACTITIONER = 'practitioner',
}

export interface ValuationResult {
  value: number
  currency: string
  confidence: number
  range?: {
    min: number
    max: number
  }
  details?: Record<string, any>
}

// Forecast
export interface Forecast {
  id: string
  companyId: string
  type: 'revenue' | 'ebitda'
  years: number
  method: 'arima' | 'prophet' | 'manual'
  predictions: ForecastPrediction[]
  scenarios?: {
    best: ForecastPrediction[]
    worst: ForecastPrediction[]
  }
  createdAt: string
  updatedAt: string
}

export interface ForecastPrediction {
  year: number
  value: number
  confidence?: number
}

// Workflow
export interface Workflow {
  id: string
  companyId: string
  type: 'succession' | 'valuation'
  currentPhase: number
  phases: WorkflowPhase[]
  status: 'active' | 'completed' | 'paused'
  createdAt: string
  updatedAt: string
}

export interface WorkflowPhase {
  id: string
  name: string
  description: string
  order: number
  tasks: Task[]
  status: 'pending' | 'in_progress' | 'completed'
}

export interface Task {
  id: string
  title: string
  description?: string
  assignedTo?: string
  dueDate?: string
  status: 'pending' | 'in_progress' | 'completed'
  priority: 'low' | 'medium' | 'high'
  createdAt: string
  updatedAt: string
}
