export interface ApiResponse {
  statusCode: number
  headers: Record<'Content-Type', 'text/html' | 'application/json'>
  body: string
}
