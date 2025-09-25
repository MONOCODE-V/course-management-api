# Railway Deployment Guide

## Step-by-Step Deployment Instructions

### 1. **Set Environment Variables in Railway**
Go to your Railway project dashboard and add these environment variables:

```
MONGODB_URI=mongodb+srv://minamagdypro_db_user:monocode@cluster0.mekcew4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
NODE_ENV=production
JWT_SECRET=your-super-secret-jwt-key-2025-make-it-very-long-and-random-for-security
JWT_EXPIRES_IN=7d
BCRYPT_ROUNDS=12
```

**⚠️ IMPORTANT**: Do NOT set the `PORT` variable in Railway - Railway automatically assigns this.

### 2. **Common Railway Deployment Issues & Solutions**

#### Issue: "Application failed to respond"
- **Solution**: Make sure your app listens on `0.0.0.0` (now fixed in index.js)
- **Solution**: Don't set PORT in Railway environment variables

#### Issue: "Build failed" 
- **Solution**: Check that your `package.json` has the correct `start` script
- **Solution**: Make sure all dependencies are in `package.json`, not just `devDependencies`

#### Issue: "Database connection failed"
- **Solution**: Verify your MongoDB URI is correct in Railway environment variables
- **Solution**: Make sure your MongoDB Atlas allows connections from `0.0.0.0/0`

#### Issue: "Module not found"
- **Solution**: Run `npm install` locally and commit `package-lock.json`
- **Solution**: Make sure you're using `"type": "module"` in package.json for ES6 imports

### 3. **Testing Your Deployment**

Once deployed, test these endpoints:
- `GET https://your-railway-url.railway.app/` - Root endpoint
- `GET https://your-railway-url.railway.app/health` - Health check
- `POST https://your-railway-url.railway.app/api/auth/register` - User registration

### 4. **Monitoring Logs**
- Use `railway logs` command or check logs in Railway dashboard
- Look for database connection messages
- Check for port binding confirmation

### 5. **Railway CLI Commands**
```bash
# Login to Railway
railway login

# Link to your project
railway link

# View logs
railway logs

# Check status
railway status
```

## Troubleshooting Checklist

- ✅ Environment variables set in Railway (not in .env)
- ✅ MongoDB Atlas allows Railway IP range (0.0.0.0/0)
- ✅ App listens on 0.0.0.0 and uses process.env.PORT
- ✅ All dependencies in package.json
- ✅ Start script defined
- ✅ No syntax errors in code
