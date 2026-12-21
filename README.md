# Hola Mundo: despliegues

El mismo Hola Mundo desplegado en varias plataformas.

## Probar en local

```
docker build -t hola-mundo .
docker run --rm -p 127.0.0.1:8080:8080 hola-mundo
```

Abrir http://127.0.0.1:8080

## Despliegues

| Plataforma | Docker | URL |
|---|---|---|
| Railway | Sí | https://deployments-production.up.railway.app |
| Vercel | Sí | https://deployments-woad.vercel.app |
| DigitalOcean App Platform | No (sitio estático gratis) | https://hammerhead-app-veeha.ondigitalocean.app |
| Heroku | Sí | omitido |
| AWS Elastic Beanstalk | Sí | http://hola-mundo-env.eba-3uvpttfn.us-east-1.elasticbeanstalk.com |
| Netlify | No | https://starlit-cactus-e56b94.netlify.app |
| AWS Amplify | No | https://main.d26mmsfowzqoey.amplifyapp.com |
| Supabase | No (Edge Function) | Prod: https://aqhqeovazzodbrhawssd.supabase.co/functions/v1/hola-mundo <br> QA: https://gmwjvtwtxaveutdbmduc.supabase.co/functions/v1/hola-mundo |
