# Overview

This is a Node.js REST API for a restaurant menu management system. The application provides endpoints to retrieve and filter menu items for a food service business, featuring items like snacks, drinks, and lunch options. Built with Express.js, it currently uses in-memory storage for menu data.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Backend Architecture

**Framework**: Express.js (v5.1.0)
- Chosen for its simplicity, widespread adoption, and robust middleware ecosystem
- Lightweight and performant for RESTful API development
- Well-suited for small to medium-scale applications

**Server Structure**: Single-file application (index.js)
- Monolithic structure appropriate for current scale
- All routes and data handling in one file
- Easy to understand and modify for small projects
- **Consideration**: As the application grows, should be refactored into modular structure (routes/, controllers/, models/)

**Data Model**: Menu items with the following schema:
- `id`: UUID (generated using uuid v13)
- `name`: String (item name)
- `description`: String (item description)
- `price`: Number (decimal price)
- `category`: String (classification: Snacks, Drinks, Lunch, etc.)
- `imageUrl`: String (external image URL from Unsplash)
- `isAvailable`: Boolean (availability status)

## Data Storage

**Current Solution**: In-memory array storage
- Menu items stored in a JavaScript array
- Data persists only during server runtime
- **Limitation**: Data is lost on server restart
- **Trade-off**: Simplicity and zero setup vs. persistence

**Future Consideration**: 
- Should migrate to a persistent database (e.g., PostgreSQL with Drizzle ORM, MongoDB, or SQLite)
- Current structure allows easy migration to database-backed storage

## API Design

**RESTful Endpoints** (Full CRUD):

**Read Operations**:
- `GET /api/menu` - Retrieve all menu items (200 OK)
- `GET /api/menu?category={category}` - Filter items by category (case-insensitive, 200 OK)
- `GET /api/menu/:id` - Retrieve a single menu item by ID (200 OK or 404 Not Found)

**Create Operation**:
- `POST /api/menu` - Create a new menu item (201 Created)
  - Request body: MenuItem object without ID
  - Required fields: name, description, price, category
  - Optional fields: imageUrl, isAvailable (defaults to true)
  - Returns: Newly created item with auto-generated UUID

**Update Operation**:
- `PUT /api/menu/:id` - Replace/update an existing menu item (200 OK or 404 Not Found)
  - Request body: Complete MenuItem object
  - Required fields: name, description, price, category
  - Preserves the original ID

**Delete Operation**:
- `DELETE /api/menu/:id` - Delete a menu item (204 No Content or 404 Not Found)

**Response Format**: JSON
- Returns array of MenuItem objects for collection endpoints
- Returns single MenuItem object for individual item endpoints
- Returns error object with descriptive message for failures

**Error Handling**:
- 400 Bad Request for missing required fields
- 404 Not Found for non-existent menu items
- 201 Created for successful item creation
- 204 No Content for successful deletion

## ID Generation

**Strategy**: UUID v4 (Universally Unique Identifiers)
- Guarantees globally unique identifiers
- Prevents ID collision in distributed systems
- Better than sequential IDs for security (non-predictable)
- Enables future scalability across multiple servers/databases

## Middleware

**JSON Parsing**: `express.json()`
- Parses incoming JSON request bodies
- Enables POST/PUT operations for creating and updating menu items

# External Dependencies

## Core Dependencies

**express** (v5.1.0)
- Web application framework
- Handles HTTP routing, middleware, and request/response cycle
- Latest major version with improved performance and TypeScript support

**uuid** (v13.0.0)
- Generates RFC4122 UUIDs
- Used for creating unique menu item identifiers
- Cryptographically strong random number generation

**@types/node** (v22.13.11)
- TypeScript type definitions for Node.js
- Provides IntelliSense and type checking support
- Development dependency for better developer experience

## External Services

**Unsplash**
- Image hosting CDN
- Provides menu item images via public URLs
- No API key required for public images
- **Consideration**: Images are externally hosted; links may break if Unsplash changes URLs

## Runtime Environment

**Port Configuration**: Dynamic port binding
- Defaults to port 3000
- Respects `PORT` environment variable for deployment flexibility
- Compatible with cloud platforms (Heroku, Replit, etc.)