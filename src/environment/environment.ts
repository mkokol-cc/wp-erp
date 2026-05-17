export const environment = {
  production: true,
  apiUrl: 'https://tu-dominio.com/wp-json/wc/v3', // ¡IMPORTANTE! Reemplaza con la URL de tu WooCommerce en producción
  wooAuth: 'Basic ' + btoa('ck_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx:cs_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx') // ¡IMPORTANTE! Reemplaza con tus claves de consumidor/secreto de WooCommerce en producción
};