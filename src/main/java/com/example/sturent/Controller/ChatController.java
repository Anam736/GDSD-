package com.example.sturent.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import com.example.sturent.Entities.ChatMessage;
import com.example.sturent.Entities.User;
import com.example.sturent.Repositories.ChatMessageRepository;
import com.example.sturent.Repositories.UserRepository;

import java.util.Optional;
import java.util.List;

@Controller
@RestController
@RequestMapping("/api/chat")
public class ChatController {

    @Autowired
    private ChatMessageRepository chatMessageRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @MessageMapping("/chat.sendMessage")
    public void sendMessage(@Payload ChatMessage chatMessage) {
        chatMessage.setType(ChatMessage.MessageType.CHAT);
        chatMessageRepository.save(chatMessage);

        if (chatMessage.getReceiver() == null || chatMessage.getReceiver().isEmpty()) {
            // Öffentliche Nachricht, falls benötigt
            messagingTemplate.convertAndSend("/topic/public", chatMessage);
        } else {
            Optional<User> receiverUser = userRepository.findByUsername(chatMessage.getReceiver());
            receiverUser.ifPresent(user -> {
                user.setUnreadMessages(user.getUnreadMessages() + 1);
                userRepository.save(user);
            });
            // Private Nachricht: Sende an ein spezifisches Thema basierend auf dem Empfängernamen
            messagingTemplate.convertAndSend("/topic/messages/" + chatMessage.getReceiver(), chatMessage);
        }
    }
    // public void sendMessage(@Payload ChatMessage chatMessage) {
    //     chatMessage.setType(ChatMessage.MessageType.CHAT);
    //     chatMessageRepository.save(chatMessage);

    //     if (chatMessage.getReceiver() != null && !chatMessage.getReceiver().isEmpty()) {
            // Optional<User> receiverUser = userRepository.findByUsername(chatMessage.getReceiver());
            // receiverUser.ifPresent(user -> {
            //     user.setUnreadMessages(user.getUnreadMessages() + 1);
            //     userRepository.save(user);
            // });

    //         messagingTemplate.convertAndSend("/topic/messages/" + chatMessage.getReceiver(), chatMessage);
    //     } else {
    //         messagingTemplate.convertAndSend("/topic/public", chatMessage);
    //     }
    // }

    @MessageMapping("/chat.addUser")
    public void addUser(@Payload ChatMessage chatMessage) {
        chatMessage.setType(ChatMessage.MessageType.JOIN);
        chatMessageRepository.save(chatMessage);
        messagingTemplate.convertAndSend("/topic/public", chatMessage);
    }

    @GetMapping("/history")
    public List<ChatMessage> getChatHistory() {
        return chatMessageRepository.findTop100ByOrderByTimestampAsc();
    }

    @GetMapping("/history/private")
    public List<ChatMessage> getPrivateChatHistory(@RequestParam String user1, @RequestParam String user2) {
        return chatMessageRepository.findTop100BySenderAndReceiverOrSenderAndReceiverOrderByTimestampAsc(
                user1, user2, user2, user1);
    }
}
