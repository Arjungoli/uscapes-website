#!/bin/bash

# Script to copy website files to 54.177.5.112

KEY_FILE="$HOME/UScape1.pem"
REMOTE_HOST="54.177.5.112"
REMOTE_USER="ec2-user"
REMOTE_PATH="/home/ec2-user/uscapes-website"
LOCAL_PATH="/home/ec2-user/uscapes-website"

echo "Checking for SSH key..."
if [ ! -f "$KEY_FILE" ]; then
    echo "ERROR: Key file not found at $KEY_FILE"
    echo "Please transfer the key from your Mac first:"
    echo "  scp /Users/arjungoli/Downloads/UScape1.pem ec2-user@172.31.23.201:~/UScape1.pem"
    exit 1
fi

echo "Setting key permissions..."
chmod 600 "$KEY_FILE"

echo "Testing SSH connection..."
ssh -i "$KEY_FILE" -o StrictHostKeyChecking=no "$REMOTE_USER@$REMOTE_HOST" "echo 'Connection successful'" || {
    echo "ERROR: Cannot connect to $REMOTE_HOST"
    exit 1
}

echo "Creating remote directory..."
ssh -i "$KEY_FILE" "$REMOTE_USER@$REMOTE_HOST" "mkdir -p $REMOTE_PATH"

echo "Copying files to $REMOTE_HOST:$REMOTE_PATH..."
rsync -avz -e "ssh -i $KEY_FILE" \
    --exclude 'node_modules' \
    --exclude '.git' \
    --exclude 'dist' \
    --exclude '.cursor' \
    "$LOCAL_PATH/" "$REMOTE_USER@$REMOTE_HOST:$REMOTE_PATH/"

echo "Done! Files copied to $REMOTE_HOST:$REMOTE_PATH"


