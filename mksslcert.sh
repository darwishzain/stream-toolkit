#!/bin/bash

# Automatically move to your nginx html directory
cd /usr/share/nginx/html || exit 1

HOTSPOT_IP=$(ip -4 -o addr show scope global | awk '{print $4}' | cut -d/ -f1 | head -n1)

mkcert -cert-file cert.pem -key-file key.pem localhost 127.0.0.1 "$HOTSPOT_IP"

echo "SSL generated for: rtmps://$HOTSPOT_IP:1936/live"