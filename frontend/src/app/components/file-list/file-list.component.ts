import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileService, FileDocument } from '../../services/file.service';

@Component({
  selector: 'app-file-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="file-list">
      <h2>📂 My Files</h2>
      <div *ngIf="files.length === 0" class="empty-state">
        <p>No files uploaded yet. Upload your first file!</p>
      </div>
      <div class="file-grid">
        <div *ngFor="let file of files" class="file-card">
          <div class="file-icon">📄</div>
          <div class="file-info">
            <h3>{{ file.fileName }}</h3>
            <p>{{ formatFileSize(file.fileSize) }}</p>
            <p class="date">{{ formatDate(file.uploadedAt) }}</p>
          </div>
          <div class="file-actions">
            <button class="btn-primary" (click)="downloadFile(file)">Download</button>
            <button class="btn-danger" (click)="deleteFile(file.id)">Delete</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .file-list {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
    h2 {
      margin-bottom: 20px;
      color: #333;
    }
    .empty-state {
      text-align: center;
      padding: 40px;
      color: #999;
    }
    .file-grid {
      display: grid;
      gap: 15px;
    }
    .file-card {
      display: flex;
      align-items: center;
      padding: 15px;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      transition: box-shadow 0.2s;
    }
    .file-card:hover {
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .file-icon {
      font-size: 40px;
      margin-right: 15px;
    }
    .file-info {
      flex: 1;
    }
    .file-info h3 {
      margin: 0 0 5px 0;
      font-size: 16px;
      color: #333;
    }
    .file-info p {
      margin: 2px 0;
      font-size: 13px;
      color: #666;
    }
    .date {
      color: #999;
    }
    .file-actions {
      display: flex;
      gap: 10px;
    }
    .file-actions button {
      padding: 8px 16px;
      font-size: 13px;
    }
  `]
})
export class FileListComponent implements OnInit {
  files: FileDocument[] = [];

  constructor(private fileService: FileService) {}

  ngOnInit() {
    this.loadFiles();
  }

  loadFiles() {
    this.fileService.getFiles().subscribe({
      next: (files) => this.files = files,
      error: (err) => console.error('Failed to load files:', err)
    });
  }

  downloadFile(file: FileDocument) {
    this.fileService.downloadFile(file.id).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = file.fileName;
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => console.error('Download failed:', err)
    });
  }

  deleteFile(fileId: string) {
    if (confirm('Are you sure you want to delete this file?')) {
      this.fileService.deleteFile(fileId).subscribe({
        next: () => this.loadFiles(),
        error: (err) => console.error('Delete failed:', err)
      });
    }
  }

  formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString();
  }
}
