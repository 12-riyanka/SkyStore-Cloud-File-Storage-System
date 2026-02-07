import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileService } from '../../services/file.service';

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="upload-section">
      <input type="file" (change)="onFileSelected($event)" #fileInput>
      <button class="btn-primary" (click)="uploadFile()" [disabled]="!selectedFile || uploading">
        {{ uploading ? 'Uploading...' : 'Upload File' }}
      </button>
      <span *ngIf="selectedFile" class="file-name">{{ selectedFile.name }}</span>
    </div>
  `,
  styles: [`
    .upload-section {
      background: white;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 20px;
      display: flex;
      gap: 10px;
      align-items: center;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }
    .file-name {
      color: #666;
      font-size: 14px;
    }
    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `]
})
export class FileUploadComponent {
  @Output() fileUploaded = new EventEmitter<void>();
  selectedFile: File | null = null;
  uploading = false;

  constructor(private fileService: FileService) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  uploadFile() {
    if (!this.selectedFile) return;
    
    this.uploading = true;
    this.fileService.uploadFile(this.selectedFile).subscribe({
      next: () => {
        this.uploading = false;
        this.selectedFile = null;
        this.fileUploaded.emit();
      },
      error: (err) => {
        console.error('Upload failed:', err);
        this.uploading = false;
        alert('Upload failed. Please try again.');
      }
    });
  }
}
