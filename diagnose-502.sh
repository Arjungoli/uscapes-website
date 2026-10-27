#!/bin/bash

# Diagnostic script for 502 Bad Gateway error
# Run this on 54.177.5.112

echo "=== Diagnosing 502 Bad Gateway Error ==="
echo ""

echo "1. Checking if application is running..."
ps aux | grep -E "vite|node|npm" | grep -v grep || echo "   ❌ No application process found"

echo ""
echo "2. Checking what's listening on common ports..."
netstat -tlnp 2>/dev/null | grep -E ":3000|:5173|:80|:443" || ss -tlnp 2>/dev/null | grep -E ":3000|:5173|:80|:443" || echo "   No processes found on common ports"

echo ""
echo "3. Checking nginx configuration..."
if [ -f /etc/nginx/sites-available/default ]; then
    echo "   Found: /etc/nginx/sites-available/default"
    echo "   Proxy configuration:"
    grep -A 5 "proxy_pass" /etc/nginx/sites-available/default 2>/dev/null || echo "   No proxy_pass found"
elif [ -f /etc/nginx/nginx.conf ]; then
    echo "   Found: /etc/nginx/nginx.conf"
    grep -A 5 "proxy_pass" /etc/nginx/nginx.conf 2>/dev/null || echo "   No proxy_pass found"
else
    echo "   ❌ Nginx config not found in common locations"
fi

echo ""
echo "4. Checking nginx status..."
systemctl status nginx --no-pager -l 2>/dev/null | head -10 || service nginx status 2>/dev/null | head -10

echo ""
echo "5. Checking if website files exist..."
if [ -d "/home/ec2-user/uscapes-website" ]; then
    echo "   ✅ Website directory exists"
    ls -la /home/ec2-user/uscapes-website/ | head -10
else
    echo "   ❌ Website directory not found"
fi

echo ""
echo "6. Checking for built files..."
if [ -d "/home/ec2-user/uscapes-website/dist" ]; then
    echo "   ✅ dist directory exists"
    ls -la /home/ec2-user/uscapes-website/dist/ | head -5
else
    echo "   ❌ dist directory not found - site may need to be built"
fi

echo ""
echo "=== Diagnosis Complete ==="

