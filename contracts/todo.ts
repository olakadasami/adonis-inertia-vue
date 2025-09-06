// shared contract type for Todo that both backend and frontend can import
export interface TodoDTO {
  id: number
  title: string
  completed: boolean
  createdAt: string
  updatedAt: string
}
