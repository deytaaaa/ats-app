export type ApplicationStatus =
  | 'Saved'
  | 'Applied'
  | 'Phone Screen'
  | 'Interview'
  | 'Offer'
  | 'Rejected'

export type LocationType = 'Remote' | 'Hybrid' | 'On-site'

export type Priority = 'Low' | 'Medium' | 'High'

export interface Application {
  id: string
  user_id: string

  company_name: string
  job_title: string
  status: ApplicationStatus

  date_applied: string | null
  job_url: string | null

  salary_min: number | null
  salary_max: number | null

  location: string | null
  location_type: LocationType | null

  contact_name: string | null
  contact_email: string | null

  notes: string | null
  resume_version: string | null

  priority: Priority

  follow_up_date: string | null

  created_at: string
  updated_at: string
}

// Payloads used by forms / mutations
export interface ApplicationCreateInput {
  company_name: string
  job_title: string
  status: ApplicationStatus
  date_applied?: string | null
  job_url?: string | null

  salary_min?: number | null
  salary_max?: number | null

  location?: string | null
  location_type?: LocationType | null

  contact_name?: string | null
  contact_email?: string | null

  notes?: string | null
  resume_version?: string | null

  priority?: Priority
  follow_up_date?: string | null
}

export type ApplicationUpdateInput = Partial<ApplicationCreateInput>

export interface ApplicationsFilters {
  search?: string
  status?: ApplicationStatus | 'All' | ''
  locationType?: LocationType | 'All'
  location_type?: LocationType | 'All'
  priority?: Priority | 'All'
  from?: string
  to?: string
  date_from?: string
  date_to?: string
}


