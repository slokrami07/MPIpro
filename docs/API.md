# QR Ticket Machine API

## Base URL
`/api`

## Game Endpoints

### 1. Finish Game
**POST** `/game/finish`
Creates an anonymous wallet for the tickets won.

**Request:**
```json
{ "ticketsWon": 250, "gameSessionId": "session-123" }
```

**Response 201:**
```json
{
  "success": true,
  "token": "uuid-v4-token",
  "claimUrl": "http://domain.com/claim/uuid-v4-token",
  "ticketsWon": 250,
  "message": "Scan the QR code to claim your tickets"
}
```

## Ticket Endpoints

### 1. Claim Tickets
**GET** `/ticket/claim/:token`
Retrieves the wallet details using the token.

**Response 200:**
```json
{
  "success": true,
  "tickets": 250,
  "wonAt": "2024-01-15T10:00:00Z",
  "isViewed": false,
  "claimUrl": "...",
  "token": "..."
}
```

### 2. Mark Viewed
**POST** `/ticket/mark-viewed/:token`
Updates the `viewedAt` timestamp (non-destructive).

---

## Health Check
**GET** `/health`
Returns system status.
