This folder describes how to set up Let's Encrypt with nginx and certbot using Docker.

Steps (outline):
1. Point your domain to the server IP
2. Use nginx config from nginx/ to serve web and proxy /api to backend
3. Run certbot to obtain certs (see certbot docker image docs). Example:
   docker run -it --rm --name certbot \
     -v /etc/letsencrypt:/etc/letsencrypt \
     -v /var/lib/letsencrypt:/var/lib/letsencrypt \
     certbot/certbot certonly --webroot -w /var/www/html -d yourdomain.com
4. Configure nginx to use the certificates and reload.

I can automate these steps for your specific domain if you provide DNS access.
