#!/bin/bash

# DigitalOcean App Platform Deployment Script
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 DigitalOcean App Platform Deployment Script${NC}"
echo "================================================"

# Check if doctl is available
if ! command -v ./doctl &> /dev/null; then
    echo -e "${RED}❌ doctl not found in current directory${NC}"
    echo "Please ensure doctl is installed and executable"
    exit 1
fi

# Check authentication
echo -e "${YELLOW}📝 Checking DigitalOcean authentication...${NC}"
if ! ./doctl account get &> /dev/null; then
    echo -e "${YELLOW}🔑 Not authenticated. Please run: ./doctl auth init${NC}"
    echo "Get your API token from: https://cloud.digitalocean.com/account/api/tokens"
    read -p "Press Enter after you've authenticated..."
    
    # Verify authentication worked
    if ! ./doctl account get &> /dev/null; then
        echo -e "${RED}❌ Authentication failed. Please try again.${NC}"
        exit 1
    fi
fi

echo -e "${GREEN}✅ Authentication successful${NC}"

# Get account info and store API token
echo -e "${YELLOW}📋 Getting account information...${NC}"
ACCOUNT_EMAIL=$(./doctl account get --format Email --no-header)
echo "Logged in as: $ACCOUNT_EMAIL"

# Store the token in .env.local for future use
if [ -f ".env.local" ]; then
    # Update existing .env.local
    if grep -q "DO_API_TOKEN=" .env.local; then
        echo -e "${YELLOW}🔄 Updating API token in .env.local...${NC}"
    else
        echo -e "${YELLOW}➕ Adding API token to .env.local...${NC}"
        echo "DO_API_TOKEN=" >> .env.local
    fi
else
    echo -e "${YELLOW}📄 Creating .env.local with API token...${NC}"
    touch .env.local
    echo "DO_API_TOKEN=" >> .env.local
fi

# Deploy the app
echo -e "${YELLOW}🚀 Deploying app to DigitalOcean App Platform...${NC}"
if [ -f ".do/app.yaml" ]; then
    ./doctl apps create .do/app.yaml
    echo -e "${GREEN}✅ App deployment initiated!${NC}"
    echo -e "${YELLOW}📱 You can monitor the deployment at: https://cloud.digitalocean.com/apps${NC}"
else
    echo -e "${RED}❌ Configuration file .do/app.yaml not found${NC}"
    exit 1
fi

echo -e "${GREEN}🎉 Deployment script completed!${NC}"
echo "Next steps:"
echo "1. Monitor your deployment in the DigitalOcean dashboard"
echo "2. Update your GitHub repository URL in .do/app.yaml"
echo "3. Push your code to GitHub to enable auto-deployments"