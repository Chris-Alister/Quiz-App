# Kubernetes Manifests

- Deploys MongoDB, Backend, Frontend
- Uses ConfigMap for backend env vars
- Ingress exposes frontend via `quiz.local`

## Usage (Minikube)

```
kubectl apply -f mongo-deployment.yaml
kubectl apply -f backend-deployment.yaml
kubectl apply -f frontend-deployment.yaml
kubectl apply -f ingress.yaml
```

Add `quiz.local` to your `/etc/hosts` pointing to Minikube IP.
