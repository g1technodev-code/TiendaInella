export interface OrderNotificationData {
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  total: number;
  items: Array<{ name: string; quantity: number; price: number }>;
}

export class NotificationService {
  /**
   * Prepared Email Notification Handler.
   * Integration point for Resend / SendGrid / SMTP / Nodemailer.
   * Set process.env.EMAIL_API_KEY or SMTP parameters when production service is chosen.
   */
  static async sendOrderEmailNotification(data: OrderNotificationData): Promise<boolean> {
    const apiKey = process.env.EMAIL_API_KEY || process.env.RESEND_API_KEY;
    console.log(`[NotificationService] Preparing email notification for Order ${data.orderId} to ${data.customerEmail}`);

    if (!apiKey) {
      console.info(
        `[NotificationService] EMAIL_API_KEY not configured. Notification prepared but not sent to remote server. Order total: $${data.total}`
      );
      return false;
    }

    // Example payload for production integration:
    // await resend.emails.send({ from: 'orders@tiendainella.com', to: data.customerEmail, subject: `Confirmación de Pedido #${data.orderId}`, ... })
    return true;
  }

  /**
   * Prepared WhatsApp Notification Handler.
   * Integration point for WhatsApp Business Cloud API / Twilio WhatsApp API.
   * Set process.env.WHATSAPP_API_TOKEN & process.env.WHATSAPP_PHONE_NUMBER_ID.
   */
  static async sendOrderWhatsAppNotification(data: OrderNotificationData): Promise<boolean> {
    const token = process.env.WHATSAPP_API_TOKEN;
    const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;

    if (!data.customerPhone) {
      console.log(`[NotificationService] No customer phone provided for order ${data.orderId}`);
      return false;
    }

    console.log(`[NotificationService] Preparing WhatsApp notification for Order ${data.orderId} to ${data.customerPhone}`);

    if (!token || !phoneId) {
      console.info(
        `[NotificationService] WHATSAPP_API_TOKEN not configured. Notification prepared for ${data.customerPhone}.`
      );
      return false;
    }

    // Example payload for Meta WhatsApp Cloud API integration:
    // await axios.post(`https://graph.facebook.com/v18.0/${phoneId}/messages`, { messaging_product: 'whatsapp', to: data.customerPhone, ... })
    return true;
  }
}
