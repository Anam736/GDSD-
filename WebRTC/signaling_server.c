#include "signaling_server.h"
#include <openssl/hmac.h>
#include <openssl/evp.h>
#include <openssl/sha.h>
#include <openssl/bio.h>
#include <openssl/buffer.h>

#define SHA1_HASH_SIZE 20

static ws_client_t *ws_clients = NULL;
mutex_t ws_clients_mutex;

// Mutexwrapper
void mutex_init(mutex_t *m) { pthread_mutex_init(m, NULL); }
void mutex_lock(mutex_t *m) { pthread_mutex_lock(m); }
void mutex_unlock(mutex_t *m) { pthread_mutex_unlock(m); }
void mutex_destroy(mutex_t *m) { pthread_mutex_destroy(m); }

//Close socket
static void close_socket(socket_t s) {
    close(s);
}

static void sha1(const unsigned char *message, size_t message_len, unsigned char *digest) {
    SHA1(message, message_len, digest);
}

static void base64_encode(const unsigned char *data, size_t input_length, char *encoded_data) {
    BIO *bio, *b64;
    BUF_MEM *bufferPtr;


    b64 = BIO_new(BIO_f_base64());
    bio = BIO_new(BIO_s_mem());
    bio = BIO_push(b64, bio);

    BIO_set_flags(bio, BIO_FLAGS_BASE64_NO_NL);

    BIO_write(bio, data, input_length);
    BIO_flush(bio);

    BIO_get_mem_ptr(bio, &bufferPtr);

    memcpy(encoded_data, bufferPtr->data, bufferPtr->length);
    encoded_data[bufferPtr->length] = '\0';

    BIO_free_all(bio);
}

static void add_client_with_ip(socket_t sock, const char *client_ip) {
    mutex_lock(&ws_clients_mutex);
    ws_client_t *new_client = (ws_client_t *) malloc(sizeof(ws_client_t));
    if (new_client) {
        new_client->sock = sock;
        strncpy(new_client->ip, client_ip, sizeof(new_client->ip) - 1);
        new_client->ip[sizeof(new_client->ip) - 1] = '\0';
        new_client->id[0] = '\0'; // ID will be set later when a register comes
        new_client->next = ws_clients;
        ws_clients = new_client;
    }
    mutex_unlock(&ws_clients_mutex);
}

static void remove_client(socket_t sock) {
    mutex_lock(&ws_clients_mutex);
    ws_client_t **curr = &ws_clients;
    while (*curr) {
        if ((*curr)->sock == sock) {
            ws_client_t *tmp = *curr;
            *curr = (*curr)->next;
            free(tmp);
            break;
        }
        curr = &((*curr)->next);
    }
    mutex_unlock(&ws_clients_mutex);
}

static ws_client_t *find_client_by_id(const char *id) {
    mutex_lock(&ws_clients_mutex);
    ws_client_t *curr = ws_clients;
    while (curr) {
        if (strcmp(curr->id, id) == 0) {
            mutex_unlock(&ws_clients_mutex);
            return curr;
        }
        curr = curr->next;
    }
    mutex_unlock(&ws_clients_mutex);
    return NULL;
}

static ws_client_t *update_or_add_client_registration(const char *clientId, const char *ip, socket_t sock) {
    mutex_lock(&ws_clients_mutex);
    ws_client_t *existing_by_id = NULL;
    ws_client_t *curr = ws_clients;
    while (curr) {
        if (strcmp(curr->id, clientId) == 0) {
            existing_by_id = curr;
            break;
        }
        curr = curr->next;
    }
    ws_client_t *existing_by_socket = NULL;
    curr = ws_clients;
    while (curr) {
        if (curr->sock == sock) {
            existing_by_socket = curr;
            break;
        }
        curr = curr->next;
    }
    if (existing_by_id && existing_by_id->sock != sock) {
        remove_client(existing_by_id->sock);
        existing_by_id = NULL;
    }
    if (existing_by_socket) {
        strncpy(existing_by_socket->id, clientId, sizeof(existing_by_socket->id) - 1);
        existing_by_socket->id[sizeof(existing_by_socket->id) - 1] = '\0';
        strncpy(existing_by_socket->ip, ip, sizeof(existing_by_socket->ip) - 1);
        existing_by_socket->ip[sizeof(existing_by_socket->ip) - 1] = '\0';
        mutex_unlock(&ws_clients_mutex);
        return existing_by_socket;
    } else {
        ws_client_t *new_client = (ws_client_t *) malloc(sizeof(ws_client_t));
        if (new_client) {
            new_client->sock = sock;
            strncpy(new_client->id, clientId, sizeof(new_client->id) - 1);
            new_client->id[sizeof(new_client->id) - 1] = '\0';
            strncpy(new_client->ip, ip, sizeof(new_client->ip) - 1);
            new_client->ip[sizeof(new_client->ip) - 1] = '\0';
            new_client->next = ws_clients;
            ws_clients = new_client;
        }
        mutex_unlock(&ws_clients_mutex);
        return new_client;
    }
}

void send_ws_frame(socket_t sock, const char *data, size_t len, unsigned char opcode) {
    // Header buffer, maximum 10 bytes long
    unsigned char header[10];
    int header_len = 2;

    // Set FIN (1) and the opcode
    header[0] = 0x80 | (opcode & 0x0F);

    // No masking of server frames (Mask Bit = 0)
    if (len <= 125) {
        header[1] = (unsigned char)len;
    } else if (len <= 65535) {
        header[1] = 126;
        header[2] = (len >> 8) & 0xFF;
        header[3] = len & 0xFF;
        header_len = 4;
    } else {
        header[1] = 127;
        header[2] = (len >> 56) & 0xFF;
        header[3] = (len >> 48) & 0xFF;
        header[4] = (len >> 40) & 0xFF;
        header[5] = (len >> 32) & 0xFF;
        header[6] = (len >> 24) & 0xFF;
        header[7] = (len >> 16) & 0xFF;
        header[8] = (len >> 8) & 0xFF;
        header[9] = len & 0xFF;
        header_len = 10;
    }

    // Send the header and then the payload
    if (send(sock, header, header_len, 0) < 0) {
        perror("send header");
        return;
    }
    if (send(sock, data, len, 0) < 0) {
        perror("send payload");
    }
}

static void send_to_client(const char *msg, size_t len, const char *target_id) {
    ws_client_t *target = find_client_by_id(target_id);
    if (target) {
        send_ws_frame(target->sock, msg, len, 0x01);
    } else {
        printf("No client with ID %s found.\n", target_id);
    }
}

static void broadcast_message(const char *msg, size_t len, socket_t sender_sock) {
    mutex_lock(&ws_clients_mutex);
    ws_client_t *curr = ws_clients;
    while (curr) {
        if (curr->sock != sender_sock) {
            send_ws_frame(curr->sock, msg, len, 0x01);
        }
        curr = curr->next;
    }
    mutex_unlock(&ws_clients_mutex);
}

static void print_active_clients() {
    mutex_lock(&ws_clients_mutex);
    printf("[Debug] --- Active Clients ---\n");
    ws_client_t *curr = ws_clients;
    while (curr) {
        printf("[Debug] ID=%s, Socket=%d, IP=%s\n", curr->id, curr->sock, curr->ip);
        curr = curr->next;
    }
    printf("[Debug] -----------------------\n");
    mutex_unlock(&ws_clients_mutex);
}

static int do_handshake(socket_t sock, char *client_ip, size_t ip_size) {
    char buffer[4096];
    int received = (int) recv(sock, buffer, sizeof(buffer) - 1, 0);
    if (received <= 0)
        return -1;
    buffer[received] = '\0';

    //Extract client IP
    char *ip_hdr = strstr(buffer, "X-Real-IP:");
    if (ip_hdr) {
        ip_hdr += strlen("X-Real-IP:");
        while (*ip_hdr == ' ') ip_hdr++;
        int i = 0;
        while (ip_hdr[i] != '\r' && ip_hdr[i] != '\n' && ip_hdr[i] != '\0' && i < (int)(ip_size - 1)) {
            client_ip[i] = ip_hdr[i];
            i++;
        }
        client_ip[i] = '\0';
    } else {
        strncpy(client_ip, "unknown", ip_size);
        client_ip[ip_size - 1] = '\0';
    }

    // Extract the WebSocket key
    char *key_ptr = strstr(buffer, "Sec-WebSocket-Key:");
    if (!key_ptr)
        return -1;
    key_ptr += strlen("Sec-WebSocket-Key:");
    while (*key_ptr == ' ') key_ptr++;
    char key[256] = {0};
    int j = 0;
    while (*key_ptr != '\r' && *key_ptr != '\n' && *key_ptr && j < 255) {
        key[j++] = *key_ptr++;
    }
    key[j] = '\0';

    // Combine the key with the standard GUID
    char key_guid[512];
    snprintf(key_guid, sizeof(key_guid), "%s258EAFA5-E914-47DA-95CA-C5AB0DC85B11", key);

    unsigned char hash[SHA1_HASH_SIZE];
    sha1((unsigned char *) key_guid, strlen(key_guid), hash);

    char accept_key[128];
    base64_encode(hash, SHA1_HASH_SIZE, accept_key);

    char response[512];
    snprintf(response, sizeof(response),
             "HTTP/1.1 101 Switching Protocols\r\n"
             "Upgrade: websocket\r\n"
             "Connection: Upgrade\r\n"
             "Sec-WebSocket-Accept: %s\r\n\r\n",
             accept_key);
    send(sock, response, (int) strlen(response), 0);
    return 0;
}

void parseWebSocketPayload(socket_t sock, const char* payload) {
    printf("Parsing payload: %s\n", payload);

    // Registration: If it's a register request
    if (strstr(payload, "\"type\":\"register\"") != NULL) {
        // Extract the ID
        char *id_ptr = strstr(payload, "\"id\":\"");
        if (id_ptr) {
            id_ptr += strlen("\"id\":\"");
            char client_id[64] = {0};
            char *end = strchr(id_ptr, '\"');
            if (end) {
                size_t id_len = end - id_ptr;
                if (id_len < sizeof(client_id)) {
                    strncpy(client_id, id_ptr, id_len);
                    client_id[id_len] = '\0';
                    // Update the client entry in the list based on the socket
                    mutex_lock(&ws_clients_mutex);
                    ws_client_t *curr = ws_clients;
                    while (curr) {
                        if (curr->sock == sock) {
                            strncpy(curr->id, client_id, sizeof(curr->id) - 1);
                            curr->id[sizeof(curr->id) - 1] = '\0';
                            break;
                        }
                        curr = curr->next;
                    }
                    mutex_unlock(&ws_clients_mutex);
                    print_active_clients();
                }
            }
        }
    }
    // Handle SDP offer
    else if (strstr(payload, "\"type\":\"offer\"") != NULL) {
        char targetId[64] = {0};
        char *target_ptr = strstr(payload, "\"target\":\"");
        if (target_ptr) {
            target_ptr += strlen("\"target\":\"");
            char *end = strchr(target_ptr, '\"');
            if (end) {
                size_t target_len = end - target_ptr;
                if (target_len < sizeof(targetId)) {
                    strncpy(targetId, target_ptr, target_len);
                    targetId[target_len] = '\0';
                }
            }
        }
        if (strlen(targetId) > 0) {
            printf("Forwarding SDP Offer to %s\n", targetId);
            send_to_client(payload, strlen(payload), targetId);
        } else {
            printf("Offer - sending broadcast\n");
            broadcast_message(payload, strlen(payload), sock);
        }
    }
    // Handle SDP answer
    else if (strstr(payload, "\"type\":\"answer\"") != NULL) {
        char targetId[64] = {0};
        char *target_ptr = strstr(payload, "\"target\":\"");
        if (target_ptr) {
            target_ptr += strlen("\"target\":\"");
            char *end = strchr(target_ptr, '\"');
            if (end) {
                size_t target_len = end - target_ptr;
                if (target_len < sizeof(targetId)) {
                    strncpy(targetId, target_ptr, target_len);
                    targetId[target_len] = '\0';
                }
            }
        }
        printf("Answer -> sending to %s\n", targetId);
        send_to_client(payload, strlen(payload), targetId);
    }
    // Handle ICE / Candidate messages
    else if (strstr(payload, "\"type\":\"candidate\"") != NULL ||
             strstr(payload, "\"type\":\"ice-candidate\"") != NULL) {
        char targetId[64] = {0};
        char *target_ptr = strstr(payload, "\"target\":\"");
        if (target_ptr) {
            target_ptr += strlen("\"target\":\"");
            char *end = strchr(target_ptr, '\"');
            if (end) {
                size_t target_len = end - target_ptr;
                if (target_len < sizeof(targetId)) {
                    strncpy(targetId, target_ptr, target_len);
                    targetId[target_len] = '\0';
                }
            }
        }
        if (strlen(targetId) > 0) {
            printf("Candidate -> sending to %s\n", targetId);
            send_to_client(payload, strlen(payload), targetId);
        } else {
            printf("Candidate -> sending broadcast\n");
            broadcast_message(payload, strlen(payload), sock);
        }
    }
    // Send all other message types as broadcast
    else {
        printf("Unknown WS message -> broadcasting\n");
        broadcast_message(payload, strlen(payload), sock);
    }
}

void process_signaling_message(socket_t sock, const char *msg, ssize_t len, ws_connection_t *conn) {
    // Append newly received data to the connection buffer
    char *new_buf = realloc(conn->recv_buffer, conn->recv_buffer_len + len);
    if (!new_buf) {
        printf("Memory allocation failed (Socket %d)\n", sock);
        free(conn->recv_buffer);  // Only free once!
        conn->recv_buffer = NULL;
        conn->recv_buffer_len = 0;
        return;
    }
    conn->recv_buffer = new_buf;
    memcpy(conn->recv_buffer + conn->recv_buffer_len, msg, len);
    conn->recv_buffer_len += len;

    size_t offset = 0;
    // As long as at least 7 bytes (minimum size of a frame) are available:
    while (conn->recv_buffer_len - offset >= 7) {
        unsigned char *data = (unsigned char *)conn->recv_buffer + offset;
        unsigned char fin = data[0] & 0x80;
        unsigned char opcode = data[0] & 0x0F;
        unsigned char mask_flag = data[1] & 0x80;
        unsigned int payload_length = data[1] & 0x7F;
        int header_size = 2;

        // Handle special opcodes:
        if (opcode == 0x8) {
            printf("Close frame received (Socket %d)\n", sock);
            offset = conn->recv_buffer_len;
            break;
        } else if (opcode == 0x9) {
            send_ws_frame(sock, NULL, 0, 0xA);
            offset += 2;
            continue;
        } else if (opcode == 0xA) {
            offset += 2;
            continue;
        } else if (opcode != 0x1 && opcode != 0x0) {
            offset += 2;
            continue;
        }

        // If the payload length is in extended format:
        if (payload_length == 126) {
            if (conn->recv_buffer_len - offset < 4)
                break; // Header incomplete
            payload_length = (data[2] << 8) | data[3];
            header_size = 4;
        } else if (payload_length == 127) {
            printf("64-bit Payload length not implemented (Socket %d)\n", sock);
            break;
        }

        if (!mask_flag) {
            printf("Unmasked data received -> invalid (Socket %d)\n", sock);
            offset += header_size;
            continue;
        }

        // Check if the entire frame (header + 4 masking bytes + payload) is in the buffer
        if (conn->recv_buffer_len - offset < (size_t)(header_size + 4 + payload_length))
            break; // Wait for more data

        int total_frame_size = header_size + 4 + payload_length;
        // Read the 4 masking bytes
        unsigned char mask[4];
        memcpy(mask, data + header_size, 4);
        header_size += 4;

        // Extract the payload fragment
        char *payload = malloc(payload_length + 1);
        if (!payload) {
            printf("Memory allocation failed (Socket %d)\n", sock);
            return;
        }
        memcpy(payload, data + header_size, payload_length);
        payload[payload_length] = '\0';
        // Unmask the payload (XOR with the masking key)
        for (unsigned int i = 0; i < payload_length; i++) {
            payload[i] ^= mask[i % 4];
        }

        // Insert the fragment into the connections message buffer:
        if (opcode != 0 && conn->message_len == 0) {
            conn->message = malloc(payload_length + 1);
            if (!conn->message) {
                free(payload);
                printf("Memory allocation failed (Socket %d)\n", sock);
                return;
            }
            memcpy(conn->message, payload, payload_length);
            conn->message[payload_length] = '\0';
            conn->message_len = payload_length;
        } else {
            char *tmp = realloc(conn->message, conn->message_len + payload_length + 1);
            if (!tmp) {
                free(payload);
                if (conn->message != NULL) {
                    free(conn->message);
                    conn->message = NULL;
                }
                conn->message_len = 0;
                printf("Memory allocation failed (Socket %d)\n", sock);
                return;
            }
            conn->message = tmp;
            memcpy(conn->message + conn->message_len, payload, payload_length);
            conn->message_len += payload_length;
            conn->message[conn->message_len] = '\0';
        }
        free(payload);
        offset += total_frame_size;

        // If FIN is set, the complete message has been received:
        if (fin) {
            printf("WS message received:\n%s\n", conn->message);
            parseWebSocketPayload(sock, conn->message);
            char reply[] = "{\"status\": \"received\"}";
            send_ws_frame(sock, reply, strlen(reply), 0x1);
            free(conn->message);
            conn->message = NULL;
            conn->message_len = 0;
        }
    }

    // Remove already processed data from the receive buffer
    if (offset > 0) {
        size_t remaining = conn->recv_buffer_len - offset;

        if (remaining > 0) {
            memmove(conn->recv_buffer, conn->recv_buffer + offset, remaining);
            char *new_buf2 = realloc(conn->recv_buffer, remaining);
            if (new_buf2) {
                conn->recv_buffer = new_buf2;
            }
        } else {
            free(conn->recv_buffer);
            conn->recv_buffer = NULL;
        }

        conn->recv_buffer_len = remaining;
    }
}

void *handle_signaling_client(void *arg) {
    socket_t client_sock = *(socket_t *)arg;
    free(arg);

    char client_ip[64] = {0};
    if (do_handshake(client_sock, client_ip, sizeof(client_ip)) < 0) {
        printf("Handshake failed (Socket %d).\n", client_sock);
        close_socket(client_sock);
        return NULL;
    }
    printf("WebSocket handshake successful. Client IP: %s (Socket %d)\n", client_ip, client_sock);
    add_client_with_ip(client_sock, client_ip);

    // Initialize the connection state for this connection:
    ws_connection_t conn = {0, 0, NULL, 0};

    char buffer[1024];
    ssize_t received;
    while ((received = read(client_sock, buffer, sizeof(buffer))) > 0) {
        process_signaling_message(client_sock, buffer, received, &conn);
    }

    // Free any remaining buffers
    if (conn.recv_buffer != NULL) {
        free(conn.recv_buffer);
        conn.recv_buffer = NULL;
    }
    if (conn.message != NULL) {
        free(conn.message);
        conn.message = NULL;
    }
    close_socket(client_sock);
    remove_client(client_sock);
    return NULL;
}

// Thread function for the TCP Signaling Server.
void *start_signaling_server(void *arg) {
    (void) arg;
    socket_t server_sock = socket(AF_INET, SOCK_STREAM, 0);
    if (server_sock == INVALID_SOCKET_VAL) {
        perror("TCP Socket creation failed");
        pthread_exit(NULL);
    }

    int opt = 1;
    if (setsockopt(server_sock, SOL_SOCKET, SO_REUSEADDR, &opt, sizeof(opt)) < 0) {
        perror("setsockopt failed");
        close_socket(server_sock);
        pthread_exit(NULL);
    }

    struct sockaddr_in server_addr, client_addr;
    memset(&server_addr, 0, sizeof(server_addr));
    server_addr.sin_family = AF_INET;
    server_addr.sin_addr.s_addr = INADDR_ANY;
    server_addr.sin_port = htons(SIGNALING_PORT);

    if (bind(server_sock, (struct sockaddr *)&server_addr, sizeof(server_addr)) < 0) {
        perror("TCP Bind failed");
        close_socket(server_sock);
        pthread_exit(NULL);
    }

    if (listen(server_sock, 10) < 0) {
        perror("TCP Listen failed");
        close_socket(server_sock);
        pthread_exit(NULL);
    }

    printf("WebSocket Signaling Server listening on port %d...\n", SIGNALING_PORT);

    while (1) {
        socklen_t client_len = sizeof(client_addr);
        socket_t client_sock = accept(server_sock, (struct sockaddr *)&client_addr, &client_len);
        if (client_sock == INVALID_SOCKET_VAL) {
            perror("TCP Accept failed");
            continue;
        }
        printf("TCP Signaling Server: Connection from %s:%d accepted (Socket %d)\n",
               inet_ntoa(client_addr.sin_addr), ntohs(client_addr.sin_port), client_sock);

        socket_t *pclient = malloc(sizeof(socket_t));
        if (!pclient) {
            perror("Memory allocation failed");
            close_socket(client_sock);
            continue;
        }
        *pclient = client_sock;

        pthread_t client_thread;
        if (pthread_create(&client_thread, NULL, handle_signaling_client, pclient) != 0) {
            perror("Thread creation failed");
            close_socket(client_sock);
            free(pclient);
            continue;
        }
        pthread_detach(client_thread);
    }

    close_socket(server_sock);
    pthread_exit(NULL);
}
