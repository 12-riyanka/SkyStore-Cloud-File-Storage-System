package com.resumedrive.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@Document(collection = "files")
public class FileDocument {
    @Id
    private String id;
    private String fileName;
    private String s3Key;
    private String contentType;
    private Long fileSize;
    private String folderId;
    private LocalDateTime uploadedAt;
    private LocalDateTime updatedAt;
}
