export const successResponse = (message: string, data?: any) => ({
  success: true,
  message,
  data,
});

export const errorResponse = (message: string, error?: any) => ({
  success: false,
  message,
  error,
});
export const RESPONSE_MESSAGES = {
  CREATED: (entity: string) => `${entity} created successfully`,
  UPDATED: (entity: string) => `${entity} updated successfully`,
  DELETED: (entity: string) => `${entity} deleted successfully`,
  RETRIEVE: (entity: string) => `${entity} retrieved successfully`,
  NOT_FOUND: (entity: string) => `${entity} not found`,
  EMAIL_ALREADY_IN_USE: "Email is already in use",
  INVALID_CREDENTIALS: "Invalid email or password",
  LOGIN_SUCCESS: "Login successful",
};
