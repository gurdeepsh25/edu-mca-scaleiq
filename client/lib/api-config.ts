export const API_CONFIG = {
  BASE_URL: "/api",
  ENDPOINTS: {
    // Auth Endpoints
    CHECK_USER_EXISTS: "/api/v1/auth/check-user-exists/:email",
    REGISTER: "/api/v1/auth/register",
    LOGIN: "/api/v1/auth/login",
    REFRESH_TOKEN: "/api/v1/auth/refresh-token",
    LOGOUT: "/api/v1/auth/logout",
    // User Endpoints
    GET_ADMINS: "/api/v1/users/admins",
    GET_STUDENTS: "/api/v1/users/students",
    // Exam Endpoints
    // Exam Attempt Endpoints
  },
};
