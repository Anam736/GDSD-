package com.example.sturent.Entities;

import jakarta.persistence.*;
import lombok.*;


import java.time.LocalDateTime;

@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Entity
@Table(name = "chatMessages")


public class ChatMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; // Primärschlüssel

    private String content;
    private String sender;
    private String receiver;

    private MessageType type;
    private LocalDateTime timestamp;


    public enum MessageType {
        CHAT,
        JOIN,
        LEAVE
    }

    @PrePersist
    public void prePersist() {
        this.timestamp = LocalDateTime.now();
    }


}
