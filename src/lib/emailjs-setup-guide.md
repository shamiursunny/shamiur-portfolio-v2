# 📧 EmailJS Setup Guide - Complete Instructions

This guide will help you configure EmailJS to receive contact form messages directly in your Gmail (shamiur.sunny@gmail.com).

## 🔥 Quick Setup (5 minutes)

### Step 1: Create EmailJS Account
1. Go to **https://www.emailjs.com/**
2. Click "Sign Up" 
3. Choose "Continue with Email" and sign up with your Gmail
4. Verify your email

### Step 2: Add Gmail Service
1. Go to **Dashboard** → **Email Services**
2. Click **"Add New Service"**
3. Select **"Gmail"**
4. Click **"Connect Account"**
5. Sign in to your Gmail account (shamiur.sunny@gmail.com)
6. Click **"Allow"** for all permissions
7. You'll see a Service ID like `service_123456`

### Step 3: Create Email Template
1. Go to **Dashboard** → **Email Templates**
2. Click **"Create New Template"**
3. Use this exact template:

**Template Name:** Portfolio Contact
**Subject:** New Portfolio Contact from {{from_name}}

**HTML Content:**
```
Hello Shamiur,

You have received a new contact form submission from your portfolio website:

📝 **Contact Details:**
- Name: {{from_name}}
- Email: {{from_email}}
- Subject: {{subject}}

💬 **Message:**
{{message}}

---
This message was sent from your portfolio contact form.
```

4. In the "To Email" field, enter: `shamiur.sunny@gmail.com`
5. Click **"Save Template"**
6. You'll get a Template ID like `template_123456`

### Step 4: Get Your Public Key
1. Go to **Dashboard** → **Account**
2. Copy your **Public Key** (it looks like `user_1234567890`)

### Step 5: Update Your Code
Replace these values in `src/components/portfolio/Contact.tsx`:

```javascript
const serviceId = "service_123456";     // Your actual Service ID
const templateId = "template_123456";   // Your actual Template ID  
const publicKey = "user_1234567890";    // Your actual Public Key
```

### Step 6: Test
1. Fill out your contact form
2. Check your Gmail inbox for the message
3. If not in inbox, check spam folder

## 🎯 Troubleshooting

**No email received?**
- Check spam folder
- Verify all IDs are correct
- Ensure Gmail service is connected
- Try sending a test email from EmailJS dashboard

**"Service not found" error?**
- Double-check Service ID spelling
- Make sure Gmail service is connected
- Reconnect the Gmail service

**"Template not found" error?**
- Verify Template ID is correct
- Ensure template is saved and active

## 💡 Pro Tips

1. **Rate Limits:** Free plan = 200 emails/month
2. **Domain Protection:** Add your domain in EmailJS settings for security
3. **Auto-Reply:** Create another template to auto-reply to visitors
4. **Analytics:** Check EmailJS dashboard for delivery stats

## 🚀 Ready to Deploy?

Once configured, your contact form will work perfectly! Messages will be sent directly to your Gmail with professional formatting.