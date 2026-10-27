#!/bin/bash

# Script to copy images from Mac to server
# Run this script on your Mac (not on the server)

KEY_FILE="$HOME/UScape1.pem"
REMOTE="ec2-user@54.177.5.112"
REMOTE_PUBLIC="/home/ec2-user/uscapes-website/public"
REMOTE_IMAGES="/home/ec2-user/uscapes-website/public/images"

echo "=========================================="
echo "USCAPES Image Transfer Script"
echo "=========================================="
echo ""

# Check if key file exists
if [ ! -f "$KEY_FILE" ]; then
    echo "ERROR: SSH key file not found at $KEY_FILE"
    echo "Please ensure your SSH key is in the correct location."
    exit 1
fi

# Set correct permissions for the key file
chmod 600 "$KEY_FILE"

echo "Step 1: Finding image files on your Mac..."
echo ""

echo "Images in Desktop folder:"
echo "------------------------"
ls -lh /Users/arjungoli/Desktop/*.{jpg,jpeg,png,JPG,JPEG,PNG} 2>/dev/null | awk '{print $9, "(" $5 ")"}'
echo ""

echo "Images in Desktop/LinkedIn folder:"
echo "-----------------------------------"
ls -lh /Users/arjungoli/Desktop/LinkedIn/*.{jpg,jpeg,png,JPG,JPEG,PNG,svg,SVG} 2>/dev/null | awk '{print $9, "(" $5 ")"}'
echo ""

echo "=========================================="
echo "Please identify the files:"
echo "=========================================="
echo "1. Arjun Goli image (first image you showed me):"
echo "2. Anshuman Kumar image (second image):"
echo "3. Abhay Kartha image (third image):"
echo "4. Favicon/Logo (fourth image - USCAPES logo):"
echo ""
echo "Once you know the filenames, edit this script and uncomment the scp commands below,"
echo "or run them directly in your terminal."
echo ""
echo "=========================================="
echo "Copy commands (uncomment and edit filenames):"
echo "=========================================="
echo ""
echo "# Create remote directories"
echo "ssh -i \"\$KEY_FILE\" \"\$REMOTE\" \"mkdir -p \$REMOTE_IMAGES\""
echo ""
echo "# Copy founder images (REPLACE FILENAMES BELOW)"
echo "# scp -i \"\$KEY_FILE\" /Users/arjungoli/Desktop/ARJUN_FILENAME.jpg \"\$REMOTE:\$REMOTE_IMAGES/arjun-goli.jpg\""
echo "# scp -i \"\$KEY_FILE\" /Users/arjungoli/Desktop/ANSHUMAN_FILENAME.jpg \"\$REMOTE:\$REMOTE_IMAGES/anshuman-kumar.jpg\""
echo "# scp -i \"\$KEY_FILE\" /Users/arjungoli/Desktop/ABHAY_FILENAME.jpg \"\$REMOTE:\$REMOTE_IMAGES/abhay-kartha.jpg\""
echo ""
echo "# Copy favicon (REPLACE FILENAME BELOW)"
echo "# scp -i \"\$KEY_FILE\" /Users/arjungoli/Desktop/LinkedIn/FAVICON_FILENAME.png \"\$REMOTE:\$REMOTE_PUBLIC/favicon.png\""
echo ""
echo "After copying, let me know and I'll rebuild and deploy the site!"

