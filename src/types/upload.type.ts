export interface UploadResponse {
  url: string
  public_id: string
}

export interface UploadFileResponse extends UploadResponse {
  format: string
  original_filename: string
  file_name: string
  mime_type: string
  size: number
}
