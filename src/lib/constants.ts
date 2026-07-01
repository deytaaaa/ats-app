export const STATUS_OPTIONS = [
  'Saved',
  'Applied',
  'Phone Screen',
  'Interview',
  'Offer',
  'Rejected',
] as const

export type StatusOption = (typeof STATUS_OPTIONS)[number]

export const LOCATION_TYPES = ['Remote', 'Hybrid', 'On-site'] as const

export type LocationType = (typeof LOCATION_TYPES)[number]

export const PRIORITY_OPTIONS = ['Low', 'Medium', 'High'] as const

export type PriorityOption = (typeof PRIORITY_OPTIONS)[number]
