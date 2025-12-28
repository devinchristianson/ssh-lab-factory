FROM golang:1.25 as builder

WORKDIR /app

RUN git clone https://github.com/devinchristianson/ContainerSSH

WORKDIR /app/ContainerSSH

RUN CGO_ENABLED=0 GOOS=linux go build -o /containerssh cmd/containerssh/main.go
RUN chmod +x /containerssh
ENTRYPOINT ["/containerssh"]
CMD ["--config", "/etc/containerssh/config.yaml"]
VOLUME /etc/containerssh
VOLUME /var/secrets
USER 1022:1022