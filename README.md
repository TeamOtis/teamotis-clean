# TeamOtis.net - Premium Poker & Horse Racing Apparel

## 🎯 **Project Overview**

TeamOtis.net is a comprehensive e-commerce website featuring premium poker and horse racing themed apparel. The site includes 98 individual product pages, all optimized for SEO and designed to rank #1 in Google for poker and racing merchandise.

## 📊 **Product Catalog**

### **🃏 Poker T-Shirts (78 designs)**
- **Pocket Pairs**: 14 designs (Aces through Deuces)
- **Big Card Combos**: 3 designs (Big Slick, Rocket Queen, Ajax)
- **Face Cards**: 20 designs (All suits and ranks)
- **Poker Terms**: 36 designs (Complete poker terminology)
- **Team Otis Poker**: 5 designs (Branded poker designs)

### **🐎 Horse Racing T-Shirts (20 designs)**
- **Team Otis Racing**: 10 designs (Branded racing designs)
- **Racing Terms**: 10 designs (Complete racing terminology)

## 🚀 **Deployment Options**

### **Option 1: Vercel (Recommended)**

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial TeamOtis.net deployment"
   git push origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub account
   - Import your repository
   - Deploy automatically

3. **Custom Domain**:
   - Add `teamotis.net` as custom domain in Vercel
   - Update DNS settings with your domain provider

### **Option 2: Netlify**

1. **Push to GitHub** (same as above)

2. **Connect to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub account
   - Import your repository
   - Configure build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`

3. **Custom Domain**:
   - Add `teamotis.net` as custom domain in Netlify
   - Update DNS settings

## 🛠 **Local Development**

### **Prerequisites**
- Node.js 18+ 
- npm or yarn

### **Setup**
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### **Available Scripts**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📁 **Project Structure**

```
src/
├── app/
│   ├── teamotis/           # Main TeamOtis.net pages
│   │   ├── page.tsx        # Home page
│   │   ├── poker-t-shirts/ # Poker category (78 products)
│   │   └── horse-racing-t-shirts/ # Racing category (20 products)
│   └── components/         # Reusable UI components
├── components/
│   └── ui/                 # UI component library
└── lib/
    └── utils.ts            # Utility functions
```

## 🎨 **Features**

### **SEO Optimization**
- ✅ Complete meta tags for all pages
- ✅ Open Graph and Twitter Cards
- ✅ Schema.org structured data
- ✅ Canonical URLs
- ✅ Mobile-first responsive design

### **Performance**
- ✅ Next.js 15 with Turbopack
- ✅ Optimized images and assets
- ✅ Fast loading times
- ✅ Core Web Vitals optimized

### **E-commerce Integration**
- ✅ Direct Printify store integration
- ✅ Related products system
- ✅ Product filtering and search
- ✅ Mobile-optimized shopping experience

## 🌐 **URL Structure**

```
https://teamotis.net/
├── / (Home page)
├── /poker-t-shirts/ (78 poker designs)
│   ├── /pocket-aces-unisex-jersey-short-sleeve-tee/
│   ├── /pocket-kings-unisex-jersey-short-sleeve-tee/
│   └── ... (76 more products)
└── /horse-racing-t-shirts/ (20 racing designs)
    ├── /team-otis-racing-logo-unisex-jersey-short-sleeve-tee/
    ├── /jockey-unisex-jersey-short-sleeve-tee/
    └── ... (18 more products)
```

## 🔧 **Configuration**

### **Environment Variables**
Create a `.env.local` file:
```env
NEXT_PUBLIC_SITE_URL=https://teamotis.net
NEXT_PUBLIC_PRINTIFY_STORE_URL=https://team-otis.printify.me
```

### **Custom Domain Setup**
1. **Vercel/Netlify**: Add custom domain in dashboard
2. **DNS Configuration**: Point your domain to hosting provider
3. **SSL Certificate**: Automatically provided by hosting provider

## 📈 **SEO Strategy**

### **Target Keywords**
- **Primary**: "poker t-shirts", "horse racing apparel"
- **Long-tail**: "pocket aces poker shirt", "jockey racing t-shirt"
- **Category**: "poker merchandise", "racing clothing"

### **Content Strategy**
- **98 Unique Product Pages**: Each with optimized content
- **Category Organization**: Logical grouping for search engines
- **Internal Linking**: Strategic linking between related products
- **Schema Markup**: Complete product markup for Google Shopping

## 🚀 **Future Expansion**

### **Phase 2: Hoodies**
- 98 hoodie designs using existing structure
- Same SEO optimization approach
- Category pages prepared

### **Phase 3: Additional Products**
- Sweatshirts, Youth T-Shirts, Hats, Mugs
- Scalable to 500+ total products
- Consistent branding and optimization

## 📞 **Support**

### **Technical Issues**
- Check the deployment logs in your hosting provider
- Verify environment variables are set correctly
- Ensure all dependencies are installed

### **SEO Performance**
- Monitor Google Search Console
- Track Core Web Vitals
- Analyze user engagement metrics

## 📄 **License**

This project is proprietary to TeamOtis.net. All rights reserved.

---

**🎉 TeamOtis.net - Premium Poker & Horse Racing Apparel**
*Ready to dominate search rankings for poker and racing merchandise*