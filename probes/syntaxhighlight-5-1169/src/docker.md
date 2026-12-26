```dockerfile
# syntax=docker/dockerfile:1
ARG V=20
FROM --platform=$BUILDPLATFORM node:${V}-alpine as build
run apk add \
    # inside
    git \

    curl && echo "a \
b" 'c'
COPY --from=build --chown=a:b ["src x", "/d"]
HEALTHCHECK --interval=5m CMD curl -f http://x/ || exit 1
ONBUILD RUN echo $HOME
RUN <<EOF
echo hi # x
EOF
ENTRYPOINT ["a", "b"]
```

```docker
FROM scratch
```
