export interface AttendeeFormData {
  fullName: string
  email: string
  phone: string
  password: string
  nin: string
  idImage: File | null
  idImagePreview: string
  biometricsEnabled: boolean
}

export const emptyAttendeeForm: AttendeeFormData = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  nin: '',
  idImage: null,
  idImagePreview: '',
  biometricsEnabled: false
}
