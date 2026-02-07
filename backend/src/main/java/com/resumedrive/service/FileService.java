package com.resumedrive.service;

import com.resumedrive.model.FileDocument;
import com.resumedrive.repository.FileRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class FileService {
    
    private final FileRepository fileRepository;
    private final S3Service s3Service;
    
    public FileService(FileRepository fileRepository, S3Service s3Service) {
        this.fileRepository = fileRepository;
        this.s3Service = s3Service;
    }
    
    public FileDocument uploadFile(MultipartFile file, String folderId) throws IOException {
        String s3Key = s3Service.uploadFile(file);
        
        FileDocument fileDoc = new FileDocument();
        fileDoc.setFileName(file.getOriginalFilename());
        fileDoc.setS3Key(s3Key);
        fileDoc.setContentType(file.getContentType());
        fileDoc.setFileSize(file.getSize());
        fileDoc.setFolderId(folderId);
        fileDoc.setUploadedAt(LocalDateTime.now());
        fileDoc.setUpdatedAt(LocalDateTime.now());
        
        return fileRepository.save(fileDoc);
    }
    
    public List<FileDocument> getFilesByFolder(String folderId) {
        return fileRepository.findByFolderId(folderId);
    }
    
    public byte[] downloadFile(String fileId) {
        FileDocument fileDoc = fileRepository.findById(fileId)
                .orElseThrow(() -> new RuntimeException("File not found"));
        return s3Service.downloadFile(fileDoc.getS3Key());
    }
    
    public void deleteFile(String fileId) {
        FileDocument fileDoc = fileRepository.findById(fileId)
                .orElseThrow(() -> new RuntimeException("File not found"));
        s3Service.deleteFile(fileDoc.getS3Key());
        fileRepository.deleteById(fileId);
    }
}
