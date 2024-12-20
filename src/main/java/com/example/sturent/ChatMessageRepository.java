
package com.example.sturent;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    List<ChatMessage> findTop100ByOrderByTimestampAsc();
    List<ChatMessage> findTop100BySenderAndReceiverOrSenderAndReceiverOrderByTimestampAsc(
            String sender1, String receiver1, String sender2, String receiver2);
}