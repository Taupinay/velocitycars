const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;
const whatsappToken = process.env.WHATSAPP_API_TOKEN;
const whatsappPhoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
const whatsappRecipient = process.env.WHATSAPP_RECIPIENT_NUMBER;

if (!whatsappToken || !whatsappPhoneNumberId || !whatsappRecipient) {
  console.warn('Missing WhatsApp Cloud API configuration. Set WHATSAPP_API_TOKEN, WHATSAPP_PHONE_NUMBER_ID, and WHATSAPP_RECIPIENT_NUMBER.');
}

app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post('/send-whatsapp', async (req, res) => {
  if (!whatsappToken || !whatsappPhoneNumberId || !whatsappRecipient) {
    return res.status(500).json({ error: 'WhatsApp API is not configured.' });
  }

  const bookingDetails = req.body;
  const message = `Rent-a-Car Booking Confirmation\n\nCustomer Name: ${bookingDetails.customerName}\nEmail: ${bookingDetails.email}\nSelected Car: ${bookingDetails.selectedCar}\nPickup Date: ${bookingDetails.pickupDate}\nReturn Date: ${bookingDetails.returnDate}\nService: ${bookingDetails.serviceText}\nTotal: ${bookingDetails.total}`;

  try {
    const response = await fetch(`https://graph.facebook.com/v17.0/${whatsappPhoneNumberId}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${whatsappToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: whatsappRecipient,
        type: 'text',
        text: { body: message }
      })
    });

    const result = await response.json();

    if (!response.ok) {
      console.error('WhatsApp Cloud API error', result);
      return res.status(response.status).json({ error: result });
    }

    res.json({ success: true, result });
  } catch (error) {
    console.error('WhatsApp send failed:', error);
    res.status(500).json({ error: error.message || 'Failed to send WhatsApp message' });
  }
});

app.listen(port, () => {
  console.log(`Rent-a-Car backend listening on http://localhost:${port}`);
});
