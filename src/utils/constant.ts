// export const ROLE_TYPE = {
//   ADMIN: "ADMIN",
//   USER: "USER",
// };
// HTTP status codes
export const HTTP_STATUS = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500,
} as const;

// Response statuses
export const RESPONSE_STATUS = {
  SUCCESS: "success",
  ERROR: "error",
} as const;

// Role types
export const ROLE_TYPE = {
  ADMIN: 1,
  USER: 2,
} as const;
