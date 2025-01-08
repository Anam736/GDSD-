package com.example.sturent.Services;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import com.example.sturent.Entities.Media;
import com.example.sturent.Entities.MediaType;
import com.example.sturent.Repositories.MediaRepository;

import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.Optional;

@Service
public class MediaService {

    @Value("${media.upload.dir}")
    private String uploadDir;

    private final MediaRepository mediaRepository;

    public MediaService(MediaRepository mediaRepository) {
        this.mediaRepository = mediaRepository;
    }

    public Media saveMedia(MultipartFile file, MediaType mediaType) throws IOException {
        String fileName = StringUtils.cleanPath(file.getOriginalFilename());

        if (fileName.contains("..")) {
            throw new IOException("Invalid file name: " + fileName);
        }

        Path uploadPath = Paths.get(uploadDir);

        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        Path filePath = uploadPath.resolve(fileName);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        Media media = new Media();
        media.setName(fileName);
        media.setPath(filePath.toString());
        media.setMediaType(mediaType);

        return mediaRepository.save(media);
    }

    public List<Media> getAllMedia() {
        return mediaRepository.findAll();
    }

    public Media getMediaById(Long id) {
        return mediaRepository.findById(id).orElse(null);
    }

    public void deleteMedia(Long id) throws IOException {
        Optional<Media> optionalMedia = mediaRepository.findById(id);
        if (optionalMedia.isPresent()) {
            Media media = optionalMedia.get();
            Path path = Paths.get(media.getPath());

            try {
                Files.deleteIfExists(path);
            } catch (IOException e) {
                throw new IOException("Error deleting the media file: " + e.getMessage());
            }

            mediaRepository.delete(media);
        } else {
            throw new IOException("Media with ID " + id + " was not found.");
        }
    }

    public void resetDatabase() {
        mediaRepository.deleteAll();

        //TODO: create media and fill database
    }
}
