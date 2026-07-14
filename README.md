# Simple Node Express

โปรเจกต์ Express ขนาดเล็กสำหรับทดลองรันด้วย Node.js หรือ Docker

## รันด้วย Node.js

```bash
npm install
npm start
```

เปิด <http://localhost:3111> หรือ health check ที่ <http://localhost:3111/health>

## รันด้วย Docker

```bash
docker build -t simple-node-express .
docker run --rm -p 3111:3111 simple-node-express
```

จากนั้นเปิด <http://localhost:3111>
# node-example
