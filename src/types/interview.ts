export type InterviewType = 'Phone' | 'Video' | 'On-site' | 'Technical' | 'Panel'

export type InterviewOutcome = 'Pending' | 'Passed' | 'Failed'

export interface Interview {
  id: string
  application_id: string
  user_id: string

  interview_date: string
  type: InterviewType

  interviewer_name: string | null
  notes: string | null
  outcome: InterviewOutcome

  created_at: string
}

export interface InterviewCreateInput {
  application_id: string
  interview_date: string
  type: InterviewType
  interviewer_name?: string | null
  notes?: string | null
  outcome?: InterviewOutcome
}

export type InterviewUpdateInput = Partial<InterviewCreateInput>

