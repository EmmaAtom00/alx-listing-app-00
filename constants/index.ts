// Authentication
export const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
export const TOKEN_EXPIRY = '24h';

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 100;

// API Status Codes
export const STATUS_CODES = {
    SUCCESS: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    SERVER_ERROR: 500,
};

// Routes
export const API_ROUTES = {
    AUTH: '/api/auth',
    LISTINGS: '/api/listings',
    USERS: '/api/users',
};

// File Upload
export const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB