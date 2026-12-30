# ElmaNetwork WebSocket -> TCP Proxy

Bu küçük sunucu yalnızca **`elmanetwork.mcsh.io:25565`** adresine bağlanacak şekilde kilitlidir (başka sunuculara köprü olarak kullanılamaz).

## Telefondan 3 Adımda Yayına Alma (Render / Koyeb)
1. GitHub'da yeni bir repo aç (ör. `elmanetwork-proxy`) ve bu klasördeki dosyaları yükle (`server.js`, `package.json`, `Dockerfile`, `render.yaml`).
2. **Render.com** veya **Koyeb.com**'a GitHub ile giriş yapıp **New Web Service** seç ve bu repoyu bağla.
3. Deploy bitince verilen **`https://...`** adresini **ElmaNetwork Web İstemcisi → Proxy Ayarı** kısmına yapıştır.

Sağlık kontrolü: Tarayıcıda `https://senin-adresin` açıldığında `{"status":"ok","server":"elmanetwork.mcsh.io:25565",...}` görünür.
