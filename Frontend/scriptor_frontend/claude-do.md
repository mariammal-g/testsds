# Deploying Next.js Apps to DigitalOcean App Platform

This guide documents the process for deploying Next.js applications (especially those with shadcn/ui components) to DigitalOcean App Platform using Claude Code.

## Prerequisites

Before starting, ensure you have:
- A DigitalOcean account with API access
- `doctl` CLI installed (but not necessarily authenticated yet)
- A GitHub repository ready for the app

## Step-by-Step Deployment Process

### 1. Initial Setup and Information Gathering

**IMPORTANT**: Always ask the user for the GitHub repository URL where the app will be published before proceeding with deployment.

```
What is the GitHub repository URL where you want to publish this app?
Example: https://github.com/username/repository-name
```

### 2. Prepare the Application

Before deploying, ensure the following configurations are correct:

#### A. Package.json Configuration
```json
{
  "engines": {
    "node": ">=18.0.0"
  },
  "dependencies": {
    // Move these from devDependencies to dependencies for Next.js builds
    "@types/node": "^22",
    "@types/react": "^19", 
    "@types/react-dom": "^19",
    "typescript": "^5"
  }
}
```

#### B. Tailwind CSS Configuration (if using shadcn/ui)
Ensure `app/globals.css` uses Tailwind v3 syntax:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

#### C. Import Path Resolution
Use relative imports instead of `@/` aliases for better compatibility:
```typescript
// Instead of: import { Button } from "@/components/ui/button"
// Use: import { Button } from "../components/ui/button"
```

### 3. DigitalOcean Authentication Setup

**IMPORTANT**: Handle the DO token securely. Ask the user:

```
Do you have a DigitalOcean API token? If not, you'll need to:
1. Go to https://cloud.digitalocean.com/account/api/tokens
2. Generate a new Personal Access Token with full access
3. Copy the token (you won't be able to see it again)

Please provide your DigitalOcean API token for authentication.
```

**Security Notes:**
- Never log or display the token in plain text
- Store it temporarily only for the authentication process
- The token will be securely stored by doctl after authentication

```bash
# Authenticate with DigitalOcean using the provided token
./doctl auth init --access-token <USER_PROVIDED_TOKEN>

# Verify authentication worked
./doctl account get

# Clear the token from command history for security
history -d $(history 1)
```

**Alternative Method**: If user prefers interactive authentication:
```bash
# Interactive authentication (user enters token when prompted)
./doctl auth init
# User will be prompted to enter token securely
```

### 4. Confirm Pricing Plan

**IMPORTANT**: Before creating the app, confirm the pricing plan with the user:

```
This deployment will use DigitalOcean App Platform. The basic plan costs $5/month for a basic-xxs instance (512MB RAM, 1 vCPU). 

Would you like to proceed with the basic plan ($5/month), or would you prefer a different configuration?
```

Wait for user confirmation before proceeding.

### 5. Create and Configure the App

```bash
# Create the app using doctl (only after user confirms pricing)
./doctl apps create .do/app.yaml

# Get the app ID from the output for future reference
```

### 6. Monitor Deployment

```bash
# Check deployment status
./doctl apps get <app-id>

# View build logs if deployment fails
./doctl apps logs <app-id> web --type build
```

### 7. Verify Deployment

Once deployment shows `phase: "ACTIVE"` and all steps show `status: "SUCCESS"`, the app is live.

## Common Issues and Solutions

### Build Failures

#### 1. Missing Node.js Version
**Error**: Build fails without specific Node.js version
**Solution**: Add engines field to package.json:
```json
"engines": {
  "node": ">=18.0.0"
}
```

#### 2. pnpm Lock File Out of Sync
**Error**: "lockfile is out of date"
**Solution**: 
```bash
pnpm install
git add pnpm-lock.yaml
git commit -m "Update pnpm lockfile"
```

#### 3. Tailwind CSS Configuration Issues
**Error**: `@layer base` without matching `@tailwind base` directive
**Solution**: Update `app/globals.css` to use Tailwind v3 syntax:
- Replace `@import 'tailwindcss';` with `@tailwind base; @tailwind components; @tailwind utilities;`
- Remove `@theme inline {}` blocks (v4 specific)

#### 4. Path Alias Resolution
**Error**: "Module not found: Can't resolve '@/components/ui/...'"
**Solution**: Replace all `@/` imports with relative imports:
```bash
# Bulk replace in components
find components/ui -name "*.tsx" -exec sed -i '' 's|@/lib/utils|../../lib/utils|g' {} \;
find components/ui -name "*.tsx" -exec sed -i '' 's|@/components/ui/|./|g' {} \;
find components/ui -name "*.tsx" -exec sed -i '' 's|@/hooks/|../../hooks/|g' {} \;
```

#### 5. TypeScript Dependencies Missing
**Error**: "TypeScript but do not have required packages installed"
**Solution**: Move TypeScript packages from devDependencies to dependencies:
```json
{
  "dependencies": {
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19", 
    "typescript": "^5"
  }
}
```

This is the **most critical fix** - DigitalOcean prunes devDependencies during production builds, but Next.js needs these packages to compile TypeScript files.

### Debugging Strategies

1. **Always check build logs first**:
   ```bash
   ./doctl apps logs <app-id> web --type build --deployment <deployment-id>
   ```

2. **Test builds locally before deploying**:
   ```bash
   pnpm run build
   ```

3. **Check app status and health**:
   ```bash
   ./doctl apps get <app-id>
   ```

4. **Monitor deployment progress**:
   - Look for `phase: "BUILDING"` → `phase: "DEPLOYING"` → `phase: "ACTIVE"`
   - Ensure all steps show `status: "SUCCESS"`

## App Configuration Template

Save this as `.do/app.yaml`:
```yaml
name: your-app-name
services:
- name: web
  github:
    repo: username/repository-name
    branch: main
    deploy_on_push: true
  build_command: npm run build
  run_command: npm start
  environment_slug: node-js
  instance_count: 1
  instance_size_slug: basic-xxs
  http_port: 3000
  envs:
  - key: NODE_ENV
    value: "production"
    scope: RUN_AND_BUILD_TIME
region: blr
```

## Success Indicators

- Deployment status shows `phase: "ACTIVE"`
- All build/deploy steps show `status: "SUCCESS"`  
- Component health shows `state: "HEALTHY"`
- App is accessible via the generated DigitalOcean URL

## Notes for Future Deployments

1. **Always ask for the GitHub URL first** - don't assume or guess
2. **Handle DO tokens securely** - ask user to provide token, never log it, use interactive auth when possible
3. **Confirm pricing plan before creating the app** - $5/month basic plan needs user approval
4. **Read the actual build logs** when deployments fail instead of making random changes
5. **TypeScript dependencies must be in production dependencies** for DigitalOcean builds
6. **Test locally first** - if it doesn't build locally, it won't build on DigitalOcean
7. **Use relative imports** for maximum compatibility with different bundlers
8. **Tailwind v3 syntax** is more compatible than v4 experimental features

## Security Considerations

- **Never display DO tokens in logs or output**
- **Clear tokens from bash history after use**
- **Prefer interactive authentication when possible**
- **Verify authentication works before proceeding with deployment**