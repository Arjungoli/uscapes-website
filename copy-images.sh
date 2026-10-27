#!/bin/bash

# Script to copy image files from Mac to server
# Run this from your Mac terminal

KEY_FILE="$HOME/UScape1.pem"
REMOTE_HOST="54.177.5.112"
REMOTE_USER="ec2-user"
REMOTE_PATH="/home/ec2-user/uscapes-website/public"

echo "This script should be run from your Mac to copy images to the server."
echo ""
echo "First, make sure you have the exact filenames, then run:"
echo ""
echo "# For favicon (replace 'favicon.png' with actual filename):"
echo "scp -i \$KEY_FILE /Users/arjungoli/Desktop/LinkedIn/favicon.png \$REMOTE_USER@\$REMOTE_HOST:\$REMOTE_PATH/"
echo ""
echo "# For founder images (replace filenames with actual ones):"
echo "scp -i \$KEY_FILE /Users/arjungoli/Desktop/arjun-goli.jpg \$REMOTE_USER@\$REMOTE_HOST:\$REMOTE_PATH/images/"
echo "scp -i \$KEY_FILE /Users/arjungoli/Desktop/anshuman-kumar.jpg \$REMOTE_USER@\$REMOTE_HOST:\$REMOTE_PATH/images/"
echo "scp -i \$KEY_FILE /Users/arjungoli/Desktop/abhay-kartha.jpg \$REMOTE_USER@\$REMOTE_HOST:\$REMOTE_PATH/images/"

