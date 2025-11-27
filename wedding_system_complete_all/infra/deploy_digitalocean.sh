#!/bin/bash
# Example script: assumes you have DO token set and docker-compose.yml created on server
# 1) ssh into server and clone repo
# 2) Run this script to build and run docker-compose
set -e
REPO_URL="git@github.com:YOUR_USER/YOUR_REPO.git"
APP_DIR="/home/deploy/wedding_app"
if [ ! -d "$APP_DIR" ]; then
  ssh root@your.server 'mkdir -p /home/deploy && git clone $REPO_URL $APP_DIR'
fi
ssh root@your.server "cd $APP_DIR && docker-compose pull && docker-compose up -d --build"
echo 'Deployment triggered'
