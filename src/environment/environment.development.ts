export const environment = {
  production: false,
  // Configure via build-time replacement or a local environment file (do not commit real credentials).
  apiUrl: 'https://your-woocommerce-site.example/wp-json/wc/v3',
  // WooCommerce Basic Auth: base64("consumer_key:consumer_secret") — use a dedicated demo key.
  wooAuth: 'Basic ' + btoa('demo_user:demo_app_password'),
  demoMode: true
};
