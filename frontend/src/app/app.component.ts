import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileListComponent } from './components/file-list/file-list.component';
import { FileUploadComponent } from './components/file-upload/file-upload.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FileListComponent, FileUploadComponent],
  template: `
    <div class="container">
      <header>
        <h1>📁 Resume Drive</h1>
        <p>Google Drive Clone - File Storage System</p>
      </header>
      <app-file-upload (fileUploaded)="onFileUploaded()"></app-file-upload>
      <app-file-list #fileList></app-file-list>
    </div>
  `,
  styles: [`
    header {
      margin-bottom: 30px;
      padding: 20px 0;
      border-bottom: 2px solid #1a73e8;
    }
    h1 {
      color: #1a73e8;
      margin-bottom: 10px;
    }
    p {
      color: #666;
    }
  `]
})
export class AppComponent {
  onFileUploaded() {
    window.location.reload();
  }
}
