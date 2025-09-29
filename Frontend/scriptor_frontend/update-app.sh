#!/bin/bash

# DigitalOcean App Update Script
set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}🔄 DigitalOcean App Update Script${NC}"
echo "=================================="

# Check if app ID is provided or stored
APP_ID=""
if [ -f ".env.local" ] && grep -q "DO_APP_ID=" .env.local; then
    APP_ID=$(grep "DO_APP_ID=" .env.local | cut -d'=' -f2)
fi

if [ -z "$APP_ID" ]; then
    echo -e "${YELLOW}📋 Listing your apps:${NC}"
    ./doctl apps list
    echo ""
    read -p "Enter your App ID: " APP_ID
    
    # Store the app ID for future use
    if grep -q "DO_APP_ID=" .env.local; then
        sed -i '' "s/DO_APP_ID=.*/DO_APP_ID=$APP_ID/" .env.local
    else
        echo "DO_APP_ID=$APP_ID" >> .env.local
    fi
fi

echo -e "${YELLOW}🔄 Updating app configuration...${NC}"
./doctl apps update "$APP_ID" --spec .do/app.yaml

echo -e "${GREEN}✅ App configuration updated!${NC}"
echo -e "${YELLOW}🔄 Triggering new deployment...${NC}"
./doctl apps create-deployment "$APP_ID" --force-rebuild

echo -e "${GREEN}🎉 Update completed!${NC}"
echo "Monitor your deployment at: https://cloud.digitalocean.com/apps"