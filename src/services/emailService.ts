import { ContactFormData, QuoteRequestData } from '../types';

/**
 * EMAIL INTEGRATION CONFIGURATION
 */
export const EMAIL_CONFIG = {
  formspreeEndpoint: process.env.VITE_FORMSPREE_ENDPOINT || "https://formspree.io/f/xjgnaqkl",
  recipientEmail: "jubnazplus223@gmail.com",
};

/**
 * Sends contact message to Formspree
 */
export async function sendContactMessage(data: ContactFormData): Promise<{ success: boolean; message: string }> {
  const endpoint = EMAIL_CONFIG.formspreeEndpoint;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        _subject: `New Website Contact Inquiry: ${data.subject || 'General Inquiry'}`,
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        commodityOfInterest: data.commodityOfInterest,
        subject: data.subject,
        message: data.message
      })
    });

    if (response.ok) {
      return {
        success: true,
        message: "Thank you for contacting JUBNAZ Organic Global Market Ltd. Your message has been delivered to our team and we will get back to you shortly."
      };
    } else {
      const errorData = await response.json().catch(() => ({}));
      console.error("Formspree submission error:", errorData);
      return {
        success: false,
        message: "Unable to send message via endpoint. Please verify your details or try again."
      };
    }
  } catch (err) {
    console.error("Error sending contact message:", err);
    return {
      success: false,
      message: "A network error occurred while submitting your message. Please try again."
    };
  }
}

/**
 * Sends quote request to Formspree
 */
export async function sendQuoteRequest(data: QuoteRequestData): Promise<{ success: boolean; message: string }> {
  const endpoint = EMAIL_CONFIG.formspreeEndpoint;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        _subject: `New Export Quote Request: ${data.commodity} (${data.quantityMetricTons} MT)`,
        fullName: data.fullName,
        companyName: data.companyName || 'N/A',
        email: data.email,
        phone: data.phone,
        commodity: data.commodity,
        quantityMetricTons: `${data.quantityMetricTons} MT`,
        destinationCountry: data.destinationCountry,
        destinationPort: data.destinationPort,
        packagingPreference: data.packagingPreference || 'Standard',
        additionalNotes: data.additionalNotes || 'None'
      })
    });

    if (response.ok) {
      return {
        success: true,
        message: `Thank you, ${data.fullName}! Your quote request for ${data.quantityMetricTons} MT of ${data.commodity} has been sent successfully. Our export desk will email ${data.email} within 24 hours.`
      };
    } else {
      const errorData = await response.json().catch(() => ({}));
      console.error("Formspree quote submission error:", errorData);
      return {
        success: false,
        message: "Unable to submit quote request to endpoint. Please try again."
      };
    }
  } catch (err) {
    console.error("Error sending quote request:", err);
    return {
      success: false,
      message: "A network error occurred while sending your quote request. Please try again."
    };
  }
}
