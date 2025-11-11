# EmailJS Setup Guide for Your Portfolio

This guide will help you set up EmailJS to receive contact form messages directly in your Gmail.

## Step 1: Create EmailJS Account

1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Choose a plan (Free plan allows 200 emails/month)

## Step 2: Set Up Email Service

1. After signing in, go to "Email Services" in the dashboard
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the connection wizard to authorize EmailJS
5. Note down your **Service ID** (e.g., `service_portfolio`)

## Step 3: Create Email Template

1. Go to "Email Templates" in the dashboard
2. Click "Create New Template"
3. Use this template structure:

```
Subject: New Portfolio Contact from {{from_name}}

Hello,

You have received a new contact form submission from your portfolio website:

Name: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

Best regards,
Your Portfolio Contact Form
```

4. Set the recipient to your email: `shamiur.sunny@gmail.com`
5. Note down your **Template ID** (e.g., `template_contact`)

## Step 4: Get Public Key

1. Go to your [Dashboard](https://www.emailjs.com/dashboard/)
2. In the sidebar, click on "Account"
3. Find your "Public Key" - this is your `EMAILJS_PUBLIC_KEY`

## Step 5: Update Your Code

Replace the placeholders in your Contact component:

```javascript
const serviceId = "YOUR_SERVICE_ID"; // From Step 2
const templateId = "YOUR_TEMPLATE_ID"; // From Step 3
const publicKey = "YOUR_PUBLIC_KEY"; // From Step 4
```

## Step 6: Install and Configure

1. The EmailJS library is already installed in your package.json
2. Update the Contact component with your actual credentials
3. Deploy your changes

## Security Notes

- Never expose your private keys in client-side code
- EmailJS handles security server-side
- The free plan has rate limiting to prevent abuse
- Consider upgrading for higher volume usage

## Testing

1. Fill out your contact form
2. Check your Gmail for the message
3. If you don't receive it, check your spam folder
4. Verify all EmailJS settings are correct

## Troubleshooting

- **Emails not sending**: Check Service ID and template configuration
- **Rate limiting**: Free plan has limits, upgrade if needed
- **Template not found**: Verify Template ID is correct
- **Authentication failed**: Re-authorize your email service

## Optional: Enhanced Setup

You can add additional features like:
- Auto-reply to senders
- File attachments
- Multiple recipients
- Custom styling

For more advanced features, check the [EmailJS Documentation](https://www.emailjs.com/docs/).