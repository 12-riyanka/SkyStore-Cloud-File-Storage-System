import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface FileDocument {
  id: string;
  fileName: string;
  s3Key: string;
  contentType: string;
  fileSize: number;
  folderId?: string;
  uploadedAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class FileService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  uploadFile(file: File, folderId?: string): Observable<FileDocument> {
    const formData = new FormData();
    formData.append('file', file);
    if (folderId) {
      formData.append('folderId', folderId);
    }
    return this.http.post<FileDocument>(`${this.apiUrl}/files/upload`, formData);
  }

  getFiles(folderId?: string): Observable<FileDocument[]> {
    const params = folderId ? { folderId } : {};
    return this.http.get<FileDocument[]>(`${this.apiUrl}/files`, { params });
  }

  downloadFile(fileId: string): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/files/${fileId}/download`, {
      responseType: 'blob'
    });
  }

  deleteFile(fileId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/files/${fileId}`);
  }
}
