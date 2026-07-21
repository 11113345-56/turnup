export interface OrganiserFormData {
  orgName: string
  fullName: string
  email: string
  phone: string
  password: string
  nin: string
  idImage: File | null
  idImagePreview: string
  biometricsEnabled: boolean
}

export const emptyOrganiserForm: OrganiserFormData = {
  orgName: '',
  fullName: '',
  email: '',
  phone: '',
  password: '',
  nin: '',
  idImage: null,
  idImagePreview: '',
  biometricsEnabled: false
}