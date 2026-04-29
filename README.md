# node-docker-demo

A dummy Node.js project for the sharing of containerisation on 30 April 2026

## Building image

```sh
podman build -t node-docker-demo:latest .
```

## Starting service

```sh
podman run -d --name node-docker-demo -p 8000:80 node-docker-demo:latest
podman container logs node-docker-demo
```

## Testing

```sh
curl -i 'http://localhost:8000/'
```
