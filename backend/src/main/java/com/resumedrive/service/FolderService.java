package com.resumedrive.service;

import com.resumedrive.model.Folder;
import com.resumedrive.repository.FolderRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class FolderService {
    
    private final FolderRepository folderRepository;
    
    public FolderService(FolderRepository folderRepository) {
        this.folderRepository = folderRepository;
    }
    
    public Folder createFolder(String name, String parentId) {
        Folder folder = new Folder();
        folder.setName(name);
        folder.setParentId(parentId);
        folder.setCreatedAt(LocalDateTime.now());
        return folderRepository.save(folder);
    }
    
    public List<Folder> getFoldersByParent(String parentId) {
        return folderRepository.findByParentId(parentId);
    }
    
    public void deleteFolder(String folderId) {
        folderRepository.deleteById(folderId);
    }
}
