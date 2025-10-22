export const ENV_STAGING = "STAGING";
export const ENV_PRODUCTION = "PRODUCTION";

// ✅ Set the current environment (STAGING or PRODUCTION)
export const CURRENT_API_ENVIRONMENT = ENV_STAGING;

export const GET = "GET";
export const POST = "POST";
export const PUT = "PUT";

// ✅ Base URL function
export function getBaseUrl() {
  switch (CURRENT_API_ENVIRONMENT) {
    case ENV_STAGING:
      return "https://faircar.in:73/";
    case ENV_PRODUCTION:
      return "https://your.production.host/"; // Update this for production
    default:
      return "";
  }
}

// ✅ Clean API endpoints without trailing '?'
export const URLs = {
  GENERATE_OTP: {
    path: "apiv2/home/generate-otp",
    method: POST,
  },
  SUBMIT_OTP: {
    path: "apiv1/jwt/authenticate",
    method: POST,
  },
}