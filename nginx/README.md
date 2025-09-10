# Nginx Reverse Proxy

- Proxies `/api` to backend (GraphQL)
- Serves frontend static files
- Supports WebSocket upgrades for subscriptions

## Build and Run

```
docker build -t quiz-nginx-image .
docker run -p 80:80 quiz-nginx-image
```
