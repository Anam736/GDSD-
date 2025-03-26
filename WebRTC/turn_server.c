#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <arpa/inet.h>
#include <sys/socket.h>
#include <pthread.h>
#include <time.h>

#include <openssl/hmac.h>
#include <openssl/evp.h>
#include <openssl/md5.h>

#include "signaling_server.h"

#define TURN_PORT 3478
#define UDP_BUFFER_SIZE 2048
#define STUN_MAGIC_COOKIE 0x2112A442


typedef struct {
    unsigned short msg_type;
    unsigned short msg_length;
    unsigned int magic_cookie;
    unsigned char transaction_id[12];
} stun_header_t;

typedef struct {
    unsigned short attr_type;
    unsigned short attr_length;
} stun_attr_hdr_t;

// Allocations definitions
typedef struct allocation {
    struct sockaddr_in client_addr;   // The original client address (from the TURN client)
    socket_t relay_sock;  // The relay socket created for this allocation entry
    unsigned short relay_port;   // The assigned relay port
    unsigned int lifetime;  // The lifetime of the allocation in seconds
    time_t creation_time; // Time when the allocation was created

    int channel_bound;             // 1 if a channel was bound, otherwise 0
    unsigned short channel_number; // The bound channel range is 0x4000 to 0x7FFF
    struct sockaddr_in peer_addr;    // Is peer address to where data is be forwarded when Channel-Binded

    struct allocation *next;   // Pointer to the next allocation entry
} allocation_t;

static allocation_t *allocations = NULL;
static mutex_t allocations_mutex;

static allocation_t *create_allocation(const struct sockaddr_in *client_addr, unsigned int lifetime){
    allocation_t *alloc = malloc(sizeof(*alloc));
    if (!alloc) {
        perror("create_allocation: malloc failed");
        return NULL;
    }
    memset(alloc, 0, sizeof(*alloc));
    alloc->client_addr = *client_addr;
    alloc->lifetime = lifetime;
    alloc->creation_time = time(NULL);
    alloc->channel_bound = 0;  // No channel bound by default

    // Create relay socket (UDP)
    alloc->relay_sock = socket(AF_INET, SOCK_DGRAM, 0);
    if (alloc->relay_sock == INVALID_SOCKET_VAL){
        perror("create_allocation: socket creation failed");
        free(alloc);
        return NULL;
    }

    // Bind to any free port
    struct sockaddr_in relay_addr = {0};
    relay_addr.sin_family = AF_INET;
    relay_addr.sin_port = htons(0); // Port 0 => Ephemeral Port
    relay_addr.sin_addr.s_addr = htonl(INADDR_ANY);
    if (bind(alloc->relay_sock, (struct sockaddr *)&relay_addr, sizeof(relay_addr)) < 0){
        perror("create_allocation: bind failed");
        close(alloc->relay_sock);
        free(alloc);
        return NULL;
    }

    // Query the assigned port
    socklen_t addr_len = sizeof(relay_addr);
    if (getsockname(alloc->relay_sock, (struct sockaddr *)&relay_addr, &addr_len) < 0){
        perror("create_allocation: getsockname failed");
        close(alloc->relay_sock);
        free(alloc);
        return NULL;
    }
    alloc->relay_port = ntohs(relay_addr.sin_port);
    printf("create_allocation: Relay socket created on port %d\n", alloc->relay_port);

    // Add allocation to the global list
    mutex_lock(&allocations_mutex);
    alloc->next = allocations;
    allocations = alloc;
    mutex_unlock(&allocations_mutex);

    return alloc;
}

// Build Binding Response
static int build_stun_binding_response(const stun_header_t *req_hdr, const struct sockaddr_in *client_addr, unsigned char *out_buf, int *out_len){

    int offset = 0;

    //Header: Message Type (0x0101) - Binding Success Response
    out_buf[offset++] = 0x01;
    out_buf[offset++] = 0x01;

    //Place holder for Message Length
    int length_index = offset;
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x00;

    // Magic Cookie: 0x2112A442
    out_buf[offset++] = 0x21;
    out_buf[offset++] = 0x12;
    out_buf[offset++] = 0xA4;
    out_buf[offset++] = 0x42;

    //Transaction ID (12 Bytes)
    for (int i = 0; i < 12; i++) {
        out_buf[offset++] = req_hdr->transaction_id[i];
    }

    // TLV-Attribute: XOR-MAPPED-ADDRESS (Type 0x0020, Length 8)
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x20; // Type 0x0020

    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x08; // Length 8

    out_buf[offset++] = 0x00; // reserved
    out_buf[offset++] = 0x01; // Family: IPv4

    // XOR-Port
    uint16_t client_port = ntohs(client_addr->sin_port);
    uint16_t xor_port_val = client_port ^ (STUN_MAGIC_COOKIE >> 16);
    out_buf[offset++] = (xor_port_val >> 8) & 0xFF;
    out_buf[offset++] = xor_port_val & 0xFF;

    // XOR-IP
    uint32_t client_ip = ntohl(client_addr->sin_addr.s_addr);
    uint32_t xor_ip_val = client_ip ^ STUN_MAGIC_COOKIE;
    out_buf[offset++] = (xor_ip_val >> 24) & 0xFF;
    out_buf[offset++] = (xor_ip_val >> 16) & 0xFF;
    out_buf[offset++] = (xor_ip_val >> 8) & 0xFF;
    out_buf[offset++] = xor_ip_val & 0xFF;

    // TLV-Attribute: MAPPED-ADDRESS (Type 0x0001, Length 8)
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x01; // Type 0x0001

    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x08; // Length 8

    out_buf[offset++] = 0x00; // reserved
    out_buf[offset++] = 0x01; // Family: IPv4

    // Take the port and IP directly from client_addr for MAPPED-ADDRESS
    out_buf[offset++] = (client_port >> 8) & 0xFF;   // Port
    out_buf[offset++] = client_port & 0xFF;

    out_buf[offset++] = (client_ip >> 24) & 0xFF;    // IP
    out_buf[offset++] = (client_ip >> 16) & 0xFF;
    out_buf[offset++] = (client_ip >> 8) & 0xFF;
    out_buf[offset++] = client_ip & 0xFF;

    // TLV-Attribute: RESPONSE-ORIGIN (Type 0x802B, Length 8)
    out_buf[offset++] = 0x80;
    out_buf[offset++] = 0x2B; // Type 0x802B

    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x08; // Length 8

    out_buf[offset++] = 0x00; // reserved
    out_buf[offset++] = 0x01; // Family: IPv4

    // Port: 3478
    uint16_t resp_port = 3478;
    out_buf[offset++] = (resp_port >> 8) & 0xFF;
    out_buf[offset++] = resp_port & 0xFF;

    // IP: 0.0.0.0
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x00;

    // Now set the Message Length value
    int msg_length = offset - sizeof(stun_header_t);
    out_buf[length_index] = (msg_length >> 8) & 0xFF;
    out_buf[length_index + 1] = msg_length & 0xFF;

    *out_len = offset;
    return 0;
}

int calculate_message_integrity_binary(const unsigned char* payload, size_t payload_len, const char* username, const char* realm, const char* password, unsigned char* result) {
    // Calculate the key using MD5(username:realm:password)
    unsigned char key[16];
    char str[256];
    snprintf(str, sizeof(str), "%s:%s:%s", username, realm, password);
    MD5((unsigned char*)str, strlen(str), key);

    // Find Message Integrity attribute in binary data
    size_t mi_attr_start = 0;
    for (size_t i = 0; i < payload_len - 3; i++) {
        // Look for Message Integrity attribute header (0x0008, 0x0014)
        if (payload[i] == 0x00 && payload[i+1] == 0x08 &&
            payload[i+2] == 0x00 && payload[i+3] == 0x14) {
            mi_attr_start = i;
            break;
        }
    }

    if (mi_attr_start == 0) {
        return 0; // Message Integrity attribute not found
    }

    // Calculate hmac-sha1 over the message up to the MI attribute
    unsigned int md_len;
    HMAC(EVP_sha1(), key, 16, payload, mi_attr_start, result, &md_len);

    return 1;
}

int build_allocate_response(const stun_header_t *req_hdr, unsigned char *out_buf, int *out_len, allocation_t *alloc){
    int offset = 0;

    //STUN-Header: Message Type (Allocate Success Response = 0x0103)
    out_buf[offset++] = 0x01;
    out_buf[offset++] = 0x03;

    //Placeholder for Message Length (2 Bytes, will be updated later)
    int length_index = offset;
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x00;

    //Magic Cookie: 0x2112A442
    out_buf[offset++] = 0x21;
    out_buf[offset++] = 0x12;
    out_buf[offset++] = 0xA4;
    out_buf[offset++] = 0x42;

    //Transaction ID (12 Bytes from the request)
    for (int i = 0; i < 12; i++) {
        out_buf[offset++] = req_hdr->transaction_id[i];
    }

    //TLV-Attribute: XOR-RELAYED-ADDRESS (Type 0x0016, Length 8)
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x16;
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x08;
    out_buf[offset++] = 0x00; // reserved
    out_buf[offset++] = 0x01; // IPv4

    uint16_t relay_port = alloc->relay_port;
    uint16_t xor_relay_port = relay_port ^ (STUN_MAGIC_COOKIE >> 16);
    out_buf[offset++] = (xor_relay_port >> 8) & 0xFF;
    out_buf[offset++] = xor_relay_port & 0xFF;

    // Set Relay-IP 52.232.126.79
    unsigned int server_ip_nbo = inet_addr("52.232.126.79");
    unsigned int server_ip_hbo = ntohl(server_ip_nbo);
    unsigned int xor_relay_ip = server_ip_hbo ^ STUN_MAGIC_COOKIE;
    out_buf[offset++] = (xor_relay_ip >> 24) & 0xFF;
    out_buf[offset++] = (xor_relay_ip >> 16) & 0xFF;
    out_buf[offset++] = (xor_relay_ip >> 8) & 0xFF;
    out_buf[offset++] = xor_relay_ip & 0xFF;

    // TLV-Attribute: XOR-MAPPED-ADDRESS (Type 0x0020, Length 8)
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x20;
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x08;
    out_buf[offset++] = 0x00; // reserved
    out_buf[offset++] = 0x01; // IPv4

    uint16_t client_port = ntohs(alloc->client_addr.sin_port);
    uint16_t xor_client_port = client_port ^ (STUN_MAGIC_COOKIE >> 16);
    out_buf[offset++] = (xor_client_port >> 8) & 0xFF;
    out_buf[offset++] = xor_client_port & 0xFF;

    uint32_t client_ip = ntohl(alloc->client_addr.sin_addr.s_addr);
    uint32_t xor_client_ip = client_ip ^ STUN_MAGIC_COOKIE;
    out_buf[offset++] = (xor_client_ip >> 24) & 0xFF;
    out_buf[offset++] = (xor_client_ip >> 16) & 0xFF;
    out_buf[offset++] = (xor_client_ip >> 8) & 0xFF;
    out_buf[offset++] = xor_client_ip & 0xFF;

    //TLV-Attribute: lifetime (Type 0x000D, Length 4)
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x0D;
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x04;

    unsigned int lifetime = alloc->lifetime;
    out_buf[offset++] = (lifetime >> 24) & 0xFF;
    out_buf[offset++] = (lifetime >> 16) & 0xFF;
    out_buf[offset++] = (lifetime >> 8)  & 0xFF;
    out_buf[offset++] = (lifetime)       & 0xFF;


    // Preliminary length calculation (only up to here)
    int temp_attr_length = offset - 20;  // Don't count the header (20 bytes)
    out_buf[length_index]     = (temp_attr_length >> 8) & 0xFF;
    out_buf[length_index + 1] = temp_attr_length & 0xFF;

    // Note the position where the MI attribute will be inserted
    int mi_position = offset;


    //Add MESSAGE-INTEGRITY:

    // Insert MI attribute header (4 bytes: Type 0x0008, Length 0x0014)
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x08;
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x14;

    // Append 20 bytes placeholder (zeros) for the MI value
    memset(out_buf + offset, 0, 20);
    offset += 20;

    // Final length field: Total attribute length = offset - 20 (not counting header)
    int final_attr_length = offset - 20;
    out_buf[length_index]     = (final_attr_length >> 8) & 0xFF;
    out_buf[length_index + 1] = final_attr_length & 0xFF;

    *out_len = offset;


    // and calculates the HMAC-SHA1
    unsigned char computed_mi[20];
    if (!calculate_message_integrity_binary(out_buf, offset, "user", "sturent", "password", computed_mi)) {
        return -1;
    }

    // Overwrite the placeholder value (20 bytes)
    memcpy(out_buf + mi_position + 4, computed_mi, 20);

    return 0;
}

// Build CreatePermission Success Response
static int build_create_permission_response(const stun_header_t *req_hdr, unsigned char *out_buf, int *out_len){
    int offset = 0;

    //Message Type (0x0108 = CreatePermission Success Response) with Big-Endian
    out_buf[offset++] = 0x01; // High Byte
    out_buf[offset++] = 0x08; // Low  Byte

    //Placeholder for the Message Length
    int length_index = offset;
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x00;

    //Magic Cookie (0x2112A442)
    out_buf[offset++] = 0x21;
    out_buf[offset++] = 0x12;
    out_buf[offset++] = 0xA4;
    out_buf[offset++] = 0x42;

    //Transaction ID (12 Bytes) from req_hdr
    for (int i = 0; i < 12; i++) {
        out_buf[offset++] = req_hdr->transaction_id[i];
    }

    //Add Software attribute (Type 0x8022)
    const char *software = "RFC-5389/8489";
    unsigned short soft_len = (unsigned short)strlen(software);

    // Attribute type (0x8022)
    out_buf[offset++] = 0x80;
    out_buf[offset++] = 0x22;
    // Attribute length
    out_buf[offset++] = (soft_len >> 8) & 0xFF;
    out_buf[offset++] = (soft_len & 0xFF);
    // Copy Software string
    memcpy(&out_buf[offset], software, soft_len);
    offset += soft_len;
    // Pad to 4-byte boundary (Padding)
    int padding = (4 - (soft_len % 4)) % 4;
    memset(&out_buf[offset], 0, padding);
    offset += padding;

    // Append MI attribute
    // Set position where MI will be inserted
    int mi_position = offset;

    // MI attribute header: Type 0x0008, Length 0x0014
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x08;
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x14;

    // 20 byte placeholder
    memset(&out_buf[offset], 0, 20);
    offset += 20;

    //Enter the total attribute length  in the Message Length field
    int msg_length = offset - sizeof(stun_header_t);
    out_buf[length_index]     = (msg_length >> 8) & 0xFF;
    out_buf[length_index + 1] = (msg_length & 0xFF);

    // Calculate MI and insert
    unsigned char computed_mi[20];
    if (!calculate_message_integrity_binary(out_buf, offset, "user", "sturent", "password", computed_mi)) {
         return -1;
    }
    memcpy(out_buf + mi_position + 4, computed_mi, 20);

    *out_len = offset;
    return 0;
}


// Build Refresh Response
static int build_refresh_response(const stun_header_t *req_hdr, unsigned char *out_buf, int *out_len, unsigned int lifetime){
    int offset = 0;

    //Build STUN header: Refresh Success Response (0x0104)
    stun_header_t *resp_hdr = (stun_header_t *) out_buf;
    resp_hdr->msg_type = htons(0x0104); // Refresh Success Response
    resp_hdr->magic_cookie = htonl(STUN_MAGIC_COOKIE);
    memcpy(resp_hdr->transaction_id, req_hdr->transaction_id, 12);
    offset += sizeof(stun_header_t);

    // Add Lifetime attribute (Type 0x000D, Length 4)
    unsigned short attr_type = 0x000D;
    unsigned short attr_length = 4;
    *(unsigned short *)(out_buf + offset) = htons(attr_type);
    *(unsigned short *)(out_buf + offset + 2) = htons(attr_length);
    *(unsigned int *)(out_buf + offset + 4) = htonl(lifetime);
    offset += 8;

    //Append MI attribute (4 byte header + 20 byte placeholder)
    int mi_position = offset;
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x08;
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x14;
    memset(out_buf + offset, 0, 20);
    offset += 20;

    //Enter Message Length
    resp_hdr->msg_length = htons(offset - sizeof(stun_header_t));

    //Calculate MI
    unsigned char computed_mi[20];
    if (!calculate_message_integrity_binary(out_buf, offset, "user", "sturent", "password", computed_mi)) {
        return -1;
    }
    // Overwrite the placeholder with the calculated MI value
    memcpy(out_buf + mi_position + 4, computed_mi, 20);

    *out_len = offset;
    return 0;
}


void generate_transaction_id(unsigned char out[12]) {
    for (int i = 0; i < 12; i++) {
        out[i] = rand() & 0xFF;
    }
}

int build_data_indication(unsigned char *out_buf, const struct sockaddr_in *peer_addr, const unsigned char *data, int data_len){
    int offset = 0;

    //Message Type (0x0017) in Big-Endian
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x17;

    //placeholder for message length
    int length_index = offset;
    out_buf[offset++] = 0x00;  // high Byte
    out_buf[offset++] = 0x00;  // low  Byte

    //Magic Cookie
    out_buf[offset++] = 0x21;
    out_buf[offset++] = 0x12;
    out_buf[offset++] = 0xA4;
    out_buf[offset++] = 0x42;

    //Transaction ID generate and insert
    unsigned char transaction_id[12];
    generate_transaction_id(transaction_id);
    for (int i = 0; i < 12; i++) {
        out_buf[offset++] = transaction_id[i];
    }

    //XOR-PEER-ADDRESS attribute
    out_buf[offset++] = 0x00;   // Type high
    out_buf[offset++] = 0x12;   // Type low
    out_buf[offset++] = 0x00;   // Length high
    out_buf[offset++] = 0x08;   // Length low

    //Reserved (0x00) + Family (0x01 = IPv4)
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x01;

    //XOR-Port
    unsigned short x_port = ntohs(peer_addr->sin_port) ^ (STUN_MAGIC_COOKIE >> 16);
    out_buf[offset++] = (x_port >> 8) & 0xFF;
    out_buf[offset++] = (x_port & 0xFF);

    //XOR-IP
    unsigned int x_ip = ntohl(peer_addr->sin_addr.s_addr) ^ STUN_MAGIC_COOKIE;
    out_buf[offset++] = (x_ip >> 24) & 0xFF;
    out_buf[offset++] = (x_ip >> 16) & 0xFF;
    out_buf[offset++] = (x_ip >> 8)  & 0xFF;
    out_buf[offset++] = (x_ip & 0xFF);

    //DATA attribute (Type=0x0013, Length = data_len)
    out_buf[offset++] = 0x00;  // Type high
    out_buf[offset++] = 0x13;  // Type low
    out_buf[offset++] = (data_len >> 8) & 0xFF;
    out_buf[offset++] = (data_len & 0xFF);

    //Copy DATA payload
    memcpy(&out_buf[offset], data, data_len);
    offset += data_len;

    //Round to 4-byte boundary (Padding)
    int padding = (4 - (data_len % 4)) % 4;
    memset(&out_buf[offset], 0, padding);
    offset += padding;

    //Enter the total attribute length in Message Length field
    int msg_length = offset - sizeof(stun_header_t);  // Header = 20 Bytes
    out_buf[length_index]     = (msg_length >> 8) & 0xFF;
    out_buf[length_index + 1] = (msg_length & 0xFF);

    return offset;
}


// function to create an Allocate Error Response (401 Unauthorized)
int build_allocate_error_response_401(const stun_header_t *req_hdr, unsigned char *out_buf, int *out_len) {
    int offset = 0;

    // Message Type (Allocate Error Response = 0x0113)
    out_buf[offset++] = 0x01;  // High Byte
    out_buf[offset++] = 0x13;  // Low  Byte

    // Placeholder for Message Length
    int length_index = offset;
    out_buf[offset++] = 0x00;  // initially 0
    out_buf[offset++] = 0x00;  // initially 0

    // Magic Cookie
    out_buf[offset++] = 0x21;
    out_buf[offset++] = 0x12;
    out_buf[offset++] = 0xA4;
    out_buf[offset++] = 0x42;

    // Transaction ID copy from the request
    for (int i = 0; i < 12; i++)
        out_buf[offset++] = req_hdr->transaction_id[i];

    const char *reason_phrase = "Unauthorized";
    uint16_t reason_len = (uint16_t)strlen(reason_phrase);
    uint16_t error_code_attr_type = 0x0009;  // ERROR-CODE
    // 4 + length_of_reason -> 2 Bytes "0", 1 Byte "class", 1 Byte "number" + reason
    uint16_t error_code_attr_len = 4 + reason_len;

    // Attribute Header
    out_buf[offset++] = (error_code_attr_type >> 8) & 0xFF;
    out_buf[offset++] = (error_code_attr_type & 0xFF);
    out_buf[offset++] = (error_code_attr_len >> 8) & 0xFF;
    out_buf[offset++] = (error_code_attr_len & 0xFF);

    // First 2 Bytes = 0x0000
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x00;

    // Error 401
    out_buf[offset++] = 0x04;
    out_buf[offset++] = 0x01;

    // Reason
    memcpy(&out_buf[offset], reason_phrase, reason_len);
    offset += reason_len;

    // Round to 4 bytes for the Reason field
    int padding1 = (4 - (error_code_attr_len % 4)) % 4;
    memset(&out_buf[offset], 0, padding1);
    offset += padding1;

    // Set Realm
    const char *realm_str = "sturent";
    uint16_t realm_len = (uint16_t)strlen(realm_str);
    out_buf[offset++] = 0x00;       // Type high
    out_buf[offset++] = 0x14;       // Type low (0x0014)
    out_buf[offset++] = (realm_len >> 8) & 0xFF;
    out_buf[offset++] = (realm_len & 0xFF);
    memcpy(&out_buf[offset], realm_str, realm_len);
    offset += realm_len;

    // Round to 4 bytes for the Realm field
    int padding2 = (4 - (realm_len % 4)) % 4;
    memset(&out_buf[offset], 0, padding2);
    offset += padding2;

    // Set Nonce
    const char *nonce_str = "someNonceValueABC123";
    uint16_t nonce_len = (uint16_t)strlen(nonce_str);
    out_buf[offset++] = 0x00;  // Type high
    out_buf[offset++] = 0x15;  // Type low
    out_buf[offset++] = (nonce_len >> 8) & 0xFF;
    out_buf[offset++] = (nonce_len & 0xFF);
    memcpy(&out_buf[offset], nonce_str, nonce_len);
    offset += nonce_len;

    // Round to 4 bytes for the Nonce field
    int padding3 = (4 - (nonce_len % 4)) % 4;
    memset(&out_buf[offset], 0, padding3);
    offset += padding3;

    // Set total length
    int msg_length = offset - sizeof(stun_header_t); // 20 bytes = STUN header
    out_buf[length_index] = (msg_length >> 8) & 0xFF;
    out_buf[length_index + 1] = msg_length & 0xFF;

    *out_len = offset;
    return 0;
}



// Build Channel Bind Success Response
static int build_channel_bind_response(const stun_header_t *req_hdr, unsigned char *out_buf, int *out_len, unsigned short channel_number, const struct sockaddr_in *peer_addr){
    int offset = 0;

    //STUN Header: Message Type for Channel Bind Success Response (0x0109)
    stun_header_t *resp_hdr = (stun_header_t *) out_buf;
    resp_hdr->msg_type = htons(0x0109);
    resp_hdr->magic_cookie = htonl(STUN_MAGIC_COOKIE);
    memcpy(resp_hdr->transaction_id, req_hdr->transaction_id, 12);
    offset += sizeof(stun_header_t);

    // CHANNEL-NUMBER Attribute (Type 0x000C, Length 4)
    *(unsigned short *)(out_buf + offset) = htons(0x000C);  // Attribute type CHANNEL-NUMBER
    *(unsigned short *)(out_buf + offset + 2) = htons(4);     // Length 4
    *(unsigned short *)(out_buf + offset + 4) = htons(channel_number); // The bound channel
    *(unsigned short *)(out_buf + offset + 6) = 0;            // 2 Reserved bytes = 0
    offset += 8;

    //XOR-PEER-ADDRESS Attribute (Type 0x0012, Length 8 for IPv4)
    *(unsigned short *)(out_buf + offset) = htons(0x0012);    // Attribute type XOR-PEER-ADDRESS
    *(unsigned short *)(out_buf + offset + 2) = htons(8);       // Length 8
    offset += 4;

    // Reserved (0x00) and Family (0x01 for IPv4)
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x01;

    // XOR-Port: Calculate the port of the peer (in host byte order) XOR (STUN_MAGIC_COOKIE >> 16)
    uint16_t peer_port = ntohs(peer_addr->sin_port);
    uint16_t xor_peer_port = peer_port ^ (STUN_MAGIC_COOKIE >> 16);
    out_buf[offset++] = (xor_peer_port >> 8) & 0xFF;
    out_buf[offset++] = xor_peer_port & 0xFF;

    //XOR-IP: IP address of the peer (in host byte order) XOR STUN_MAGIC_COOKIE
    uint32_t peer_ip = ntohl(peer_addr->sin_addr.s_addr);
    uint32_t xor_peer_ip = peer_ip ^ STUN_MAGIC_COOKIE;
    out_buf[offset++] = (xor_peer_ip >> 24) & 0xFF;
    out_buf[offset++] = (xor_peer_ip >> 16) & 0xFF;
    out_buf[offset++] = (xor_peer_ip >> 8) & 0xFF;
    out_buf[offset++] = (xor_peer_ip) & 0xFF;

    //Add MESSAGE‑INTEGRITY attribute:
    int mi_position = offset;
    //Attribute header: Type 0x0008, Length 0x0014 (20 bytes)
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x08;
    out_buf[offset++] = 0x00;
    out_buf[offset++] = 0x14;

    //20 byte placeholder (initially with zeros)
    memset(out_buf + offset, 0, 20);
    offset += 20;

    // Write the total attribute length
    int msg_length = offset - sizeof(stun_header_t);
    resp_hdr->msg_length = htons(msg_length);

    // Calculate MI
    unsigned char computed_mi[20];
    if (!calculate_message_integrity_binary(out_buf, offset, "user", "sturent", "password", computed_mi)) {
         return -1;
    }
    memcpy(out_buf + mi_position + 4, computed_mi, 20);

    *out_len = offset;
    return 0;
}

void parseSTUNPayload(const unsigned char *buffer, ssize_t len, socket_t sockfd, const struct sockaddr_in *client_addr, socklen_t addr_len) {

    if (len >= 4) {
        unsigned short potential_channel = ntohs(*(unsigned short *)buffer);

        if (potential_channel >= 0x4000 && potential_channel <= 0x7FFF) {
            // This is a ChannelData message
            unsigned short payload_len = ntohs(*(unsigned short *)(buffer + 2));

            if (len < 4 + payload_len) {
                printf("Incomplete ChannelData message, ignore it\n");
                return;
            }

            // Extract the payload (data from offset 4)
            unsigned char *payload = buffer + 4;

            // Search for the corresponding allocation by client address
            mutex_lock(&allocations_mutex);
            allocation_t *alloc = allocations;
            while (alloc) {
                if (memcmp(&alloc->client_addr, client_addr, sizeof(*client_addr)) == 0) {
                    break;
                }
                alloc = alloc->next;
            }
            mutex_unlock(&allocations_mutex);

            if (alloc == NULL) {
                printf("No allocation found to forward ChannelData.\n");
                return;
            }

            if (alloc->relay_sock == INVALID_SOCKET_VAL) {
                printf("No valid relay socket in the allocation.\n");
                return;
            }

            // Send the payload to the peer address via the relay socket
            int sent = sendto(alloc->relay_sock, payload, payload_len, 0, (struct sockaddr *)&alloc->peer_addr, sizeof(alloc->peer_addr));
            if (sent < 0) {
                perror("Error sending ChannelData");
            } else {
                printf("ChannelData (Payload Length: %hu) forwarded.\n", payload_len);
            }
            return;
        }
    }

    const stun_header_t *hdr = (const stun_header_t *)buffer;
    unsigned short msg_type = ntohs(hdr->msg_type);

    unsigned char response[512];
    int response_len = 0;

    switch (msg_type) {
        case 0x0001: { // Binding Request
            build_stun_binding_response(hdr, client_addr, response, &response_len);
            sendto(sockfd, response, response_len, 0,
                   (struct sockaddr *)client_addr, addr_len);
            break;
        }

        case 0x0003: { // Allocate Request

            //Parse attributes from the request
            //buffer+len is the complete STUN packet.

            int offset = sizeof(stun_header_t);

            int total_len = len; // Total packet length
            // Look for Username (0x0006)
            int hasUsername = 0;

            while (offset + 4 <= total_len) {

                // Read attribute header
                unsigned short attr_type  = ntohs(*(unsigned short *)(buffer + offset));
                unsigned short attr_len   = ntohs(*(unsigned short *)(buffer + offset + 2));
                offset += 4;

                if (offset + attr_len > total_len) {
                    // Incomplete, just abort
                    break;
                }

                // Pointer to the value
                const unsigned char *val_ptr = (const unsigned char *)(buffer + offset);

                // Check which attribute it is
                if (attr_type == 0x0006) { // USERNAME
                    hasUsername = 1;
                }

                // STUN padding
                int padded_len = (attr_len + 3) & ~3;
                offset += padded_len;
            }

            // Check if we have all necessary fields
            if (!hasUsername) {

                //Send back a 401 unauthorized
                build_allocate_error_response_401(hdr, response, &response_len);
                sendto(sockfd, response, response_len, 0, (struct sockaddr *)client_addr, addr_len);

            } else {
                //Create the allocation
                allocation_t *alloc = create_allocation(client_addr, 600);
                if (!alloc) {
                    break;
                }

                // Build the Allocate Success Response
                build_allocate_response(hdr, response, &response_len, alloc);

                sendto(sockfd, response, response_len, 0,(struct sockaddr *)client_addr, addr_len);
            }

            break;
        }

        case 0x0008: { // CreatePermission Request
            mutex_lock(&allocations_mutex);
            allocation_t *alloc = allocations; //Set Pointer to all allocations
            while (alloc) { //Iterate through all allocations
                if (memcmp(&alloc->client_addr, client_addr, sizeof(*client_addr)) == 0) {
                    break;
                }

                alloc = alloc->next;
            }

            if (alloc) {
                int offset = sizeof(stun_header_t); // Start after the STUN header

                //Search for XOR-PEER-ADDRESS Attribute in TLV Blocks / TURN Attributes
                // len is the actuall length of all received data
                while (offset + sizeof(stun_attr_hdr_t) <= len) {

                    //Read attribute header: Type, Length
                    const stun_attr_hdr_t *attr = (const stun_attr_hdr_t *)(buffer + offset);
                    unsigned short attr_type = ntohs(attr->attr_type);
                    unsigned short attr_len  = ntohs(attr->attr_length);

                    offset += sizeof(stun_attr_hdr_t); // Searching now attribute header

                    // Check if the reported attr_len still fits in our buffer
                    if (offset + attr_len > len) {
                        // Incomplete or erroneous -> abort
                        break;
                    }

                    // 2) If its the XOR-PEER-ADDRESS TLV
                    if (attr_type == 0x0012 && attr_len >= 8) {
                        // Byte 0 is reserved
                        // Byte 1 is Family (0x01 = IPv4)
                        // Byte 2..3 is Port (XOR)
                        // Byte 4..7 is IPv4 (XOR)

                        // Check if IPv4
                        if (buffer[offset + 1] == 0x01) {
                            unsigned short raw_port = ntohs(*(unsigned short *)&buffer[offset + 2]);
                            unsigned int   raw_ip   = ntohl(*(unsigned int   *)&buffer[offset + 4]);

                            // Apply XOR
                            raw_port ^= (STUN_MAGIC_COOKIE >> 16);
                            raw_ip   ^= STUN_MAGIC_COOKIE;

                            alloc->peer_addr.sin_family      = AF_INET;
                            alloc->peer_addr.sin_port        = htons(raw_port);
                            alloc->peer_addr.sin_addr.s_addr = htonl(raw_ip);
                        }
                    }

                    //Round to 4-byte
                    int padded_len = (attr_len + 3) & ~3;
                    offset += padded_len;
                }
            }

            mutex_unlock(&allocations_mutex);

            build_create_permission_response(hdr, response, &response_len);
            sendto(sockfd, response, response_len, 0,
                   (struct sockaddr *)client_addr, addr_len);
            break;
        }

        case 0x0016: { // Send Indication
            mutex_lock(&allocations_mutex);

            allocation_t *alloc = allocations;
            while (alloc && memcmp(&alloc->client_addr, client_addr, sizeof(*client_addr)) != 0) {
                alloc = alloc->next;
            }

            if (alloc && alloc->relay_sock != INVALID_SOCKET_VAL) {

                // Offset is set right after the STUN header
                int offset = sizeof(stun_header_t);

                // Buffer limits
                // len is the total length of received data in the buffer

                struct sockaddr_in peer_addr = {0};

                // Set where the Data payload begins later
                const unsigned char *data_ptr = NULL;
                int data_len = 0;

                //Loop through all attributes as long as at least 4 bytes (attribute header: Type + Length) are available
                while (offset + sizeof(stun_attr_hdr_t) <= len) {

                    // Interpret attribute header
                    const stun_attr_hdr_t *attr = (const stun_attr_hdr_t *)(buffer + offset);
                    unsigned short attr_type = ntohs(attr->attr_type);
                    unsigned short attr_len  = ntohs(attr->attr_length);

                    offset += sizeof(stun_attr_hdr_t); // now after the header
                    if (offset + attr_len > len) {
                        // Incomplete
                        break;
                    }

                    // Process according to attribute type
                    if (attr_type == 0x0012 && attr_len >= 8) {

                        // XOR-PEER-ADDRESS: family in buffer[offset+1],
                        // Port from offset+2, IP from offset+4
                        if (buffer[offset + 1] == 0x01) { // IPv4
                            unsigned short raw_port = ntohs(*(unsigned short *)&buffer[offset + 2]);
                            unsigned int   raw_ip   = ntohl(*(unsigned int   *)&buffer[offset + 4]);

                            // Apply XOR
                            raw_port ^= (STUN_MAGIC_COOKIE >> 16);
                            raw_ip   ^= STUN_MAGIC_COOKIE;

                            peer_addr.sin_port        = htons(raw_port);
                            peer_addr.sin_addr.s_addr = htonl(raw_ip);
                            peer_addr.sin_family      = AF_INET;
                        }
                    }
                    else if (attr_type == 0x0013) {
                        // DATA: just note where it is
                        data_ptr = &buffer[offset];
                        data_len = attr_len;
                    }

                    // Round to 4-byte boundary (STUN padding)
                    int padded_len = (attr_len + 3) & ~3;
                    offset += padded_len;
                }

                // If we have the data and Peer Address, send it to the relay socket
                if (data_len > 0 && peer_addr.sin_family != 0) {
                    sendto(alloc->relay_sock, data_ptr, data_len, 0, (struct sockaddr *)&peer_addr, sizeof(peer_addr));
                }
            }

            mutex_unlock(&allocations_mutex);
            break;
        }


        case 0x0004: {
            unsigned int lifetime = 600;
            build_refresh_response(hdr, response, &response_len, lifetime);
            sendto(sockfd, response, response_len, 0,
                   (struct sockaddr *)client_addr, addr_len);
            break;
        }

        case 0x0009: {
            // Find the corresponding allocation by client address
            mutex_lock(&allocations_mutex);
            allocation_t *alloc = allocations;
            while (alloc) {
                if (memcmp(&alloc->client_addr, client_addr, sizeof(*client_addr)) == 0) {
                    break;
                }
                alloc = alloc->next;
            }
            mutex_unlock(&allocations_mutex);

            if (alloc) {
                // Declare variable for channel number
                unsigned short channel_number = 0;

                // Read the channel number from the request attributes (buffer with length len)
                int offset = sizeof(stun_header_t);
                while (offset + 4 <= len) {

                    // Read attribute type and length (in network byte order)
                    unsigned short attr_type = ntohs(*(unsigned short *)(buffer + offset));
                    unsigned short attr_length = ntohs(*(unsigned short *)(buffer + offset + 2));
                    offset += 4;  // Skip the attribute header

                    // If it's the Channel-number attribute (Type 0x000C)
                    if (attr_type == 0x000C && attr_length >= 2) {
                        channel_number = ntohs(*(unsigned short *)(buffer + offset));
                        break;
                    }

                    // Round up to 4-byte boundary
                    offset += ((attr_length + 3) & ~3);
                }

                // Set in the allocation that a channel has been bound
                alloc->channel_bound = 1;
                alloc->channel_number = channel_number;

                // Use the peer address stored in the allocation
                struct sockaddr_in peer_addr = alloc->peer_addr;

                // Build the Channel Bind Success Response
                if (build_channel_bind_response(hdr, response, &response_len, channel_number, &peer_addr) != 0) {
                    printf("Error creating Channel Bind Response.\n");
                    break;
                }
                sendto(sockfd, response, response_len, 0, (struct sockaddr *)client_addr, addr_len);
            }
            break;
        }

        default:
            printf("Unknown STUN message (0x%04X)\n", msg_type);
            break;
    }
}

// Thread function for the UDP TURN Server.
// Creates a UDP socket bound to TURN_PORT and processes incoming data.
void *start_turn_server(void *arg) {
    (void) arg;
    socket_t sockfd = socket(AF_INET, SOCK_DGRAM, 0);
    if (sockfd == INVALID_SOCKET_VAL) {
        perror("UDP Socket creation failed");
        pthread_exit(NULL);
    }

    struct sockaddr_in server_addr, client_addr;
    socklen_t client_len = sizeof(client_addr);
    char buffer[1024];

    memset(&server_addr, 0, sizeof(server_addr));
    server_addr.sin_family = AF_INET;
    server_addr.sin_addr.s_addr = INADDR_ANY;
    server_addr.sin_port = htons(TURN_PORT);

    if (bind(sockfd, (struct sockaddr *)&server_addr, sizeof(server_addr)) < 0) {
        perror("UDP Bind failed");
        close(sockfd);
        pthread_exit(NULL);
    }

    printf("UDP TURN Server listening on port %d...\n", TURN_PORT);

    while (1) {
        fd_set read_fds;
        FD_ZERO(&read_fds);
        FD_SET(sockfd, &read_fds);
        socket_t max_fd = sockfd;

        // Add all relay sockets
        mutex_lock(&allocations_mutex);
        allocation_t *curr = allocations;
        while (curr) {
            if (curr->relay_sock != INVALID_SOCKET_VAL) {
                FD_SET(curr->relay_sock, &read_fds);
                if (curr->relay_sock > max_fd) {
                    max_fd = curr->relay_sock;
                }
            }
            curr = curr->next;
        }
        mutex_unlock(&allocations_mutex);

        // Wait for activity
        int activity = select(max_fd + 1, &read_fds, NULL, NULL, NULL);
        if (activity < 0) {
            perror("select");
            continue;
        }

        // Process main socket (STUN messages)
        if (FD_ISSET(sockfd, &read_fds)) {
            struct sockaddr_in client_addr;
            socklen_t addr_len = sizeof(client_addr);
            ssize_t n = recvfrom(sockfd, buffer, UDP_BUFFER_SIZE, 0, (struct sockaddr *)&client_addr, &addr_len);
            if (n > 0) {
                parseSTUNPayload(buffer, n, sockfd, &client_addr, addr_len);
            }
        }

        // Process relay sockets (data from peer)
        mutex_lock(&allocations_mutex);
        curr = allocations;
        while (curr) {
            if (curr->relay_sock != INVALID_SOCKET_VAL && FD_ISSET(curr->relay_sock, &read_fds)) {
                struct sockaddr_in peer_addr;
                socklen_t peer_len = sizeof(peer_addr);
                unsigned char data[UDP_BUFFER_SIZE];

                int data_len = recvfrom(curr->relay_sock, data, UDP_BUFFER_SIZE, 0, (struct sockaddr *)&peer_addr, &peer_len);
                if (data_len > 0) {
                    // Send Data Indication to client via main socket
                    unsigned char indication[UDP_BUFFER_SIZE];

                    int indication_len = build_data_indication(indication, &peer_addr, data, data_len);
                    sendto(sockfd, indication, indication_len, 0, (struct sockaddr *)&curr->client_addr, sizeof(curr->client_addr));
                }
            }
            curr = curr->next;
        }
        mutex_unlock(&allocations_mutex);
    }

    close(sockfd);
    pthread_exit(NULL);
}


int main(void) {
    // Initialize the mutex for WebSocket client management and the mutex for allocations
    mutex_init(&ws_clients_mutex);
    mutex_init(&allocations_mutex);

    pthread_t signaling_thread, turn_thread;

    // Start the WebSocket Signaling Server in a separate thread
    if (pthread_create(&signaling_thread, NULL, start_signaling_server, NULL) != 0) {
        perror("Error creating TCP Signaling Server thread");
        exit(EXIT_FAILURE);
    }

    // Start the UDP TURN Server in a separate thread
    if (pthread_create(&turn_thread, NULL, start_turn_server, NULL) != 0) {
        perror("Error creating UDP TURN Server thread");
        exit(EXIT_FAILURE);
    }

    // Main thread waits for both server threads (they run indefinitely)
    pthread_join(signaling_thread, NULL);
    pthread_join(turn_thread, NULL);

    mutex_destroy(&ws_clients_mutex);
    mutex_destroy(&allocations_mutex);
    return 0;
}
