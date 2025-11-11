# 🚀 Vercel Deployment Guide for shamiur.com

This guide will help you deploy your portfolio to **Vercel** with the custom domain **shamiur.com**.

## 📋 Prerequisites

- ✅ GitHub account
- ✅ Vercel account (free)
- ✅ Domain shamiur.com (registered)

## 🔧 Step 1: Prepare Your Repository

### Push to GitHub
1. **Create a new GitHub repository** (e.g., `shamiur-portfolio`)
2. **Push your portfolio code** to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/shamiur-portfolio.git
   git push -u origin main
   ```

## 🌐 Step 2: Deploy to Vercel

### 2.1 Connect GitHub to Vercel
1. Go to [vercel.com](https://vercel.com)
2. **Sign up/Login** with GitHub
3. Click **"New Project"**
4. **Import your repository** (`shamiur-portfolio`)

### 2.2 Configure Build Settings
Vercel will auto-detect your Next.js project. Settings should be:
- **Framework Preset:** Next.js ✅
- **Build Command:** `next build` (auto)
- **Output Directory:** `.next` (auto)
- **Install Command:** `npm install` (auto)

### 2.3 Deploy
1. Click **"Deploy"**
2. Wait 2-3 minutes for deployment
3. You'll get a URL like: `shamiur-portfolio-abc123.vercel.app`

## 🔗 Step 3: Configure Custom Domain (shamiur.com)

### 3.1 Add Domain in Vercel
1. Go to your project dashboard in Vercel
2. Click **"Settings"** → **"Domains"**
3. Click **"Add Domain"**
4. Enter: `shamiur.com`
5. Click **"Add"**

### 3.2 Configure DNS
You need to update your domain's DNS settings:

**Option A: Use Vercel DNS (Recommended)**
1. In Vercel Domains settings, click **"Configure DNS"**
2. Follow Vercel's instructions to update your registrar

**Option B: Manual DNS Setup**
Add these DNS records at your domain registrar:

```
Type: CNAME
Name: @
Value: cname.vercel-dns.com

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### 3.3 SSL Certificate
- ✅ **Automatic** - Vercel provides free SSL
- ✅ **Auto-renewal** - No action needed

## 🎯 Step 4: Verify Deployment

### 4.1 Test Your Site
1. Visit `https://shamiur.com`
2. Test all features:
   - ✅ Navigation and smooth scrolling
   - ✅ Contact form (email sending)
   - ✅ Responsive design on mobile
   - ✅ All animations and interactions

### 4.2 Performance Check
Vercel automatically optimizes:
- ✅ **Edge CDN** for fast loading
- ✅ **Image optimization**
- ✅ **Code splitting**
- ✅ **Gzip compression**

## 📊 Step 5: Analytics & Monitoring

### Vercel Analytics
1. In your project dashboard, go to **"Analytics"**
2. View:
   - Page views and visitors
   - Performance metrics
   - Core Web Vitals
   - Error tracking

### EmailJS Monitoring
- ✅ Check [EmailJS Dashboard](https://www.emailjs.com/dashboard)
- ✅ Monitor email delivery rates
- ✅ View contact form submissions

## 🛠️ Step 6: Customization for Production

### Environment Variables (if needed)
If you add environment variables later:
1. Vercel Dashboard → Project → Settings → Environment Variables
2. Add variables like:
   - `NEXT_PUBLIC_API_URL`
   - `EMAILJS_SERVICE_ID`
   - `EMAILJS_TEMPLATE_ID`

### GitHub Integration
- ✅ **Automatic deployments** on `git push`
- ✅ **Preview deployments** for pull requests
- ✅ **Production deployment** on main branch

## 🔄 Step 7: Ongoing Maintenance

### Updates
1. **Make changes** to your code
2. **Push to GitHub** → Automatic deployment
3. **Test** on live site

### Domain Management
- ✅ **Auto-renewal** of SSL certificates
- ✅ **Global CDN** for performance
- ✅ **99.9% uptime** guaranteed

## 🎉 Step 8: Final Checklist

- [ ] GitHub repository created and pushed
- [ ] Vercel project deployed successfully
- [ ] Custom domain shamiur.com connected
- [ ] DNS records configured
- [ ] SSL certificate active
- [ ] Contact form tested and working
- [ ] Site performance verified
- [ ] Mobile responsiveness confirmed
- [ ] All links and interactions working

## 🆘 Troubleshooting

### Domain Not Working
- Check DNS propagation (24-48 hours)
- Verify DNS records are correct
- Clear browser cache and try incognito

### Build Errors
- Check build logs in Vercel dashboard
- Ensure all dependencies are in package.json
- Test build locally: `npm run build`

### Contact Form Issues
- Verify EmailJS credentials
- Check EmailJS dashboard for errors
- Test email delivery in spam folder

## 📞 Support

- **Vercel Support:** [vercel.com/support](https://vercel.com/support)
- **EmailJS Support:** [emailjs.com/docs](https://www.emailjs.com/docs)
- **Domain Issues:** Contact your domain registrar

---

## 🎯 Next Steps After Deployment

1. **Share your portfolio** at `https://shamiur.com`
2. **Submit to portfolios** and showcases
3. **Add to business cards** and social profiles
4. **Monitor analytics** and optimize performance

**Your professional portfolio will be live and ready to impress clients and employers!** 🚀