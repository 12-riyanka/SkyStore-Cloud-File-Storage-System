package com.resumedrive.controller;

import com.resumedrive.model.Folder;
import com.resumedrive.service.FolderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/folders")
public class FolderController {
    
    private final FolderService folderService;
    
    public FolderController(FolderService folderService) {
        this.folderService = folderService;
    }
    
    @PostMapping
    public ResponseEntity<Folder> createFolder(
            @RequestParam String name,
            @RequestParam(required = false) String parentId) {
        return ResponseEntity.ok(folderService.createFolder(name, parentId));
    }
    
    @GetMapping
    public ResponseEntity<List<Folder>> getFolders(
            @RequestParam(required = false) String parentId) {
        return ResponseEntity.ok(folderService.getFoldersByParent(parentId));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFolder(@PathVariable String id) {
        folderService.deleteFolder(id);
        return ResponseEntity.ok().build();
    }
}
