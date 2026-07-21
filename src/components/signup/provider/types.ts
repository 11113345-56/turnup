export type ServiceType =
  | 'Catering'
  | 'Decor & Styling'
  | 'Photography & Video'
  | 'Sound & DJ Equipment'
  | 'Security'
  | 'Transport'
  | 'Other'

export const SERVICE_TYPES: ServiceType[] = [
  'Catering',
  'Decor & Styling',
  'Photography & Video',
  'Sound & DJ Equipment',
  'Security',
  'Transport',
  'Other'
]

export interface ProviderFormData {
  businessName: string
  fullName: string
  email: string
  phone: string
  password: string
  serviceType: ServiceType | ''
  nin: string
  idImage: File | null
  idImagePreview: string
  biometricsEnabled: boolean
}

export const emptyProviderForm: ProviderFormData = {
  businessName: '',
  fullName: '',
  email: '',
  phone: '',
  password: '',
  serviceType: '',
  nin: '',
  idImage: null,
  idImagePreview: '',
  biometricsEnabled: false
}