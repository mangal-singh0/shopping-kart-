# AWADH VASTRAM - User Setup Guide

## Create Test Users via API

### 1. Create Admin User
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@awadhvastram.com",
    "password": "admin123",
    "roles": ["admin"]
  }'
```

**PowerShell:**
```powershell
Invoke-RestMethod -Uri "http://localhost:8080/api/auth/signup" -Method Post -ContentType "application/json" -Body '{"username":"admin","email":"admin@awadhvastram.com","password":"admin123","roles":["admin"]}'
```

### 2. Create Seller User
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "seller",
    "email": "seller@awadhvastram.com",
    "password": "seller123",
    "roles": ["seller"]
  }'
```

**PowerShell:**
```powershell
Invoke-RestMethod -Uri "http://localhost:8080/api/auth/signup" -Method Post -ContentType "application/json" -Body '{"username":"seller","email":"seller@awadhvastram.com","password":"seller123","roles":["seller"]}'
```

### 3. Create Regular User
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "customer",
    "email": "customer@awadhvastram.com",
    "password": "customer123"
  }'
```

**PowerShell:**
```powershell
Invoke-RestMethod -Uri "http://localhost:8080/api/auth/signup" -Method Post -ContentType "application/json" -Body '{"username":"customer","email":"customer@awadhvastram.com","password":"customer123"}'
```

---

## Access Dashboards

### **Seller Dashboard**
1. Go to `http://localhost:5173/login`
2. Login with:
   - Username: `seller`
   - Password: `seller123`
3. Click the dashboard icon in navbar OR go to `http://localhost:5173/seller/dashboard`
4. Click "Add Product" button
5. Fill in product details (you can add multiple image URLs separated by commas)

### **Admin Dashboard**
1. Go to `http://localhost:5173/login`
2. Login with:
   - Username: `admin`
   - Password: `admin123`
3. Click the admin icon (user icon with red color) in navbar OR go to `http://localhost:5173/admin/dashboard`
4. From here you can:
   - View all users
   - Promote users to seller role
   - Access seller dashboard as well (admins have seller privileges)

---

## Sample Product Data

When adding products, use these image URLs for testing:

**Men's Collection:**
```
https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=800
https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800
```

**Women's Collection:**
```
https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800
https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800
```

**Ethnic Collection:**
```
https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800
https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800
```

---

## Troubleshooting

**If login fails:**
- Check backend console logs (you'll see detailed login attempts)
- Verify MongoDB is running
- Check that registration was successful

**Console logs will show:**
```
2025-12-27 13:22:00 - ======================================
2025-12-27 13:22:00 - REGISTRATION ATTEMPT - Username: admin, Email: admin@awadhvastram.com
2025-12-27 13:22:01 - REGISTRATION SUCCESS - Username: admin, Roles: [ROLE_ADMIN]
2025-12-27 13:22:01 - ======================================
```
