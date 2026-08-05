class ApiResponse {
  constructor(statusCode, data, message = "Success") {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
  }
}

export default ApiResponse;

// Server Status Codes
// Informational Response Range (100 - 199)
// Succesfull Response Range (200 - 299)
// Redirection Message Response Range (300 - 399)
// Client Error Response Range (400 - 499)
// Server Error Response Range (500 - 599)
