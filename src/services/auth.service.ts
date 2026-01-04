const BASE_URL = "https://api.iranhostserver.ir";

/**
 * Discover OTP API (for debugging / exploration)
 * ⚠️ فقط برای دیباگ – بعداً حذف می‌شود
 */
export async function discoverOtp(phoneNumber: string) {
  const response = await fetch(
    `${BASE_URL}/Account/OTPLogin?phoneNumber=${phoneNumber}`,
    {
      method: "GET",
    }
  );

  const text = await response.text();
  console.log("DISCOVER OTP RESPONSE:", text);

  return text;
}

/**
 * Send OTP (Login)
 */
export async function otpLogin(phoneNumber: string) {
  const payload = {
    phoneNumber,
 
  };

  console.log("OTP PAYLOAD:", payload);

  const response = await fetch(`${BASE_URL}/Account/OTPLogin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const text = await response.text();
  console.log("OTP RESPONSE:", text);

  if (!response.ok) {
    throw new Error(text || "Failed to send OTP");
  }

  return text ? JSON.parse(text) : null;
}

/**
 * Verify OTP and receive token
 */
export async function verifyOtp(phoneNumber: string, code: string) {
  const payload = {
    phoneNumber,
    code,
  };

  console.log("VERIFY OTP PAYLOAD:", payload);

  const response = await fetch(`${BASE_URL}/Account/OTPVerifyCode`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const text = await response.text();
  console.log("VERIFY OTP RESPONSE:", text);

  if (!response.ok) {
    throw new Error(text || "OTP verification failed");
  }

  return text ? JSON.parse(text) : null;
}
