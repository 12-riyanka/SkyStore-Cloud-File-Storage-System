package com.resumedrive.repository;

import com.resumedrive.model.FileDocument;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface FileRepository extends MongoRepository<FileDocument, String> {
    List<FileDocument> findByFolderId(String folderId);
}
