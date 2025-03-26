#ifndef SIGNALING_SERVER_H
#define SIGNALING_SERVER_H

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <arpa/inet.h>
#include <sys/socket.h>
#include <pthread.h>

typedef int socket_t;
#define INVALID_SOCKET_VAL (-1)
#define SIGNALING_PORT 8082

// Mutex wrapper around pthread_mutex_t
typedef pthread_mutex_t mutex_t;
void mutex_init(mutex_t *m);
void mutex_lock(mutex_t *m);
void mutex_unlock(mutex_t *m);
void mutex_destroy(mutex_t *m);

// WebSocket client management structures
typedef struct ws_client {
    socket_t sock;
    char id[64];
    char ip[64];
    struct ws_client *next;
} ws_client_t;

typedef struct ws_connection {
    char *recv_buffer;      // Buffer for received but not yet processed bytes
    size_t recv_buffer_len; // Number of bytes in recv_buffer
    char *message;          // Buffer for assembling the WebSocket message
    size_t message_len;     // Length of the assembled message buffer
} ws_connection_t;

// Function to start the signaling server in a separate thread
void *start_signaling_server(void *arg);

// Initialize the mutex for WebSocket client management
extern mutex_t ws_clients_mutex;

#endif
