#!/bin/bash

# Script to transfer images from Mac to server
# Run this from your Mac terminal

KEY_FILE="$HOME/UScape1.pem"
REMOTE="ec2-user@54.177.5.112"
REMOTE_PUBLIC="/home/ec2-user/uscapes-website/public"
REMOTE_IMAGES="/home/ec2-user/uscapes-website/public/images"

echo "=== Finding image files ==="
echo ""
echo "Files in Desktop:"
ls -la /Users/arjungoli/Desktop/*.{jpg,jpeg,png,JPG,JPEG,PNG} 2>/dev/null | head -10

echo ""
echo "Files in Desktop/LinkedIn:"
ls -la /Users/arjungoli/Desktop/LinkedIn/*.{jpg,jpeg,png,JPG,JPEG,PNG,svg,SVG} 2>/dev/null | head -10

echo ""
echo "=== Please identify the files ==="
echo "1. Arjun Goli image filename:"
echo "2. Anshuman Kumar image filename:"
echo "3. Abhay Kartha image filename:"
echo "4. Favicon/Logo filename:"
echo ""
echo "Then run these commands (replace FILENAME with actual names):"
echo ""
echo "# Copy founder images"
echo "scp -i \$KEY_FILE /Users/arjungoli/Desktop/ARJUN_FILENAME \$REMOTE:\$REMOTE_IMAGES/arjun-goli.jpg"
echo "scp -i \$KEY_FILE /Users/arjungoli/Desktop/ANSHUMAN_FILENAME \$REMOTE:\$REMOTE_IMAGES/anshuman-kumar.jpg"
echo "scp -i \$KEY_FILE /Users/arjungoli/Desktop/ABHAY_FILENAME \$REMOTE:\$REMOTE_IMAGES/abhay-kartha.jpg"
echo ""
echo "# Copy favicon"
echo "scp -i \$KEY_FILE /Users/arjungoli/Desktop/LinkedIn/FAVICON_FILENAME \$REMOTE:\$REMOTE_PUBLIC/favicon.png"

