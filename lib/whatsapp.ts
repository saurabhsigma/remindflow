type WhatsAppResult = {
  success: boolean;
  messageId?: string;
  error?: string;
};

export async function sendWhatsAppMessage({
  phoneNumber,
  message
}: {
  phoneNumber: string;
  message: string;
}): Promise<WhatsAppResult> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_WHATSAPP_NUMBER;

  if (!accountSid || !authToken || !fromNumber) {
    return {
      success: false,
      error: "Missing Twilio API credentials"
    };
  }

  // Ensure numbers are formatted with 'whatsapp:' prefix for Twilio
  const formattedTo = phoneNumber.startsWith('whatsapp:') ? phoneNumber : `whatsapp:${phoneNumber.startsWith('+') ? phoneNumber : '+' + phoneNumber}`;
  const formattedFrom = fromNumber.startsWith('whatsapp:') ? fromNumber : `whatsapp:${fromNumber}`;

  try {
    const credentials = Buffer.from(`${accountSid}:${authToken}`).toString('base64');
    const formData = new URLSearchParams();
    formData.append('To', formattedTo);
    formData.append('From', formattedFrom);
    formData.append('Body', message);

    const response = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${credentials}`,
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: formData.toString()
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: data?.message ?? "Failed to send WhatsApp message via Twilio"
      };
    }

    return {
      success: true,
      messageId: data.sid
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown Twilio error"
    };
  }
}
