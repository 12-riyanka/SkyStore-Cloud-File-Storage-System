package com.resumedrive.repository;

import com.resumedrive.model.Folder;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface FolderRepository extends MongoRepository<Folder, String> {
    List<Folder> findByParentId(String parentId);
}
