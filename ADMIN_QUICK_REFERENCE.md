# ⚡ Admin Panel - Quick Reference

## 🔑 Admin Login

**URL:** http://localhost:3000/admin/login  
**Email:** admin@gmail.com  
**Password:** admin123

---

## 📊 Admin URLs

| Page | URL |
|------|-----|
| Login | http://localhost:3000/admin/login |
| Dashboard | http://localhost:3000/admin/dashboard |
| Products | http://localhost:3000/admin/products |
| Orders | http://localhost:3000/admin/orders |
| Customers | http://localhost:3000/admin/customers |
| Categories | http://localhost:3000/admin/categories |
| Reviews | http://localhost:3000/admin/reviews |
| Coupons | http://localhost:3000/admin/coupons |
| Analytics | http://localhost:3000/admin/analytics |
| Reports | http://localhost:3000/admin/reports |
| Settings | http://localhost:3000/admin/settings |

---

## 🚀 Quick Setup

### Create Admin User (One-Time)
```sql
-- Run in phpMyAdmin
USE fashionstore_db;

INSERT INTO users (email, password, first_name, last_name, phone, role, active, email_verified, created_at, updated_at)
VALUES ('admin@gmail.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Admin', 'User', '+91 9999999999', 'ADMIN', 1, 1, NOW(), NOW());
```

### Start Services
```bash
# 1. Start XAMPP MySQL
# 2. Backend
cd backend && mvn spring-boot:run

# 3. Frontend
cd frontend && npm run dev
```

### Access Admin Panel
1. Go to: http://localhost:3000/admin/login
2. Login with: admin@gmail.com / admin123
3. Explore dashboard!

---

## 🎯 Admin Features

### ✅ Working Now
- Dashboard with statistics
- Products table
- Orders table
- Customers table
- Search functionality
- Navigation
- Logout

### 🔨 Coming Soon
- Add/Edit products
- Update order status
- Manage categories
- Manage reviews
- Manage coupons
- Analytics charts
- Reports generation

---

## 🎨 Admin Pages

### Dashboard
- Revenue stats
- Order stats
- Product stats
- User stats
- Recent orders
- Top products

### Products
- View all products
- Search products
- Filter by category
- Product images
- Stock status
- Price display

### Orders
- View all orders
- Search orders
- Filter by status
- Customer info
- Payment status
- Order status

### Customers
- View all customers
- Search customers
- Customer stats
- Contact info
- Order history
- Block/Unblock

---

## 🔐 Security

- JWT authentication
- Role verification
- Admin-only access
- Secure password
- Auto-redirect

---

## 💡 Tips

1. **Sidebar Toggle:** Click menu icon
2. **Search:** Use top search bar
3. **Logout:** Click logout in sidebar
4. **Mobile:** Responsive design
5. **Navigation:** Click sidebar items

---

## 🐛 Troubleshooting

### Can't Login?
- Check email: admin@gmail.com
- Check password: admin123
- Verify admin user exists in DB
- Check backend is running

### Page Not Loading?
- Check frontend is running
- Check URL is correct
- Clear browser cache
- Check console for errors

### Sidebar Not Showing?
- Click menu icon (mobile)
- Check screen size
- Refresh page

---

## 📱 Keyboard Shortcuts

- **Ctrl + K** - Search (coming soon)
- **Esc** - Close modals (coming soon)
- **Tab** - Navigate forms

---

## 🎉 Quick Actions

### View Statistics
Dashboard → View all stats

### Manage Products
Products → Search/Filter → Actions

### Handle Orders
Orders → Search → View Details

### Monitor Customers
Customers → View Stats → Search

---

**Need detailed help?** See `ADMIN_SETUP.md`

**Admin Login:** http://localhost:3000/admin/login  
**Credentials:** admin@gmail.com / admin123
