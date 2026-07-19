# CN Web And Acceleration

Use this note when discussing China web deployment, `.com.cn` hosts, Ali Cloud
pipelines, ESA acceleration, WCMP WebView entry, or CN-specific env values.

## Distinctions

- CN Web is the `.com.cn` web experience deployed through the CN/Ali Cloud
  pipeline. It may use `rendering/DockerfileCN`.
- Global transactional web acceleration is the ESA/accelerated route to the
  Global web or booking experience. It is not automatically a separate frontend
  deployment.
- WCMP is a channel that may open web URLs in WebView and use auth-resolve plus
  auth-code handoff. It is not the same concern as CN Web deployment.
- Echo/BFF is a backend/domain system concern. Do not treat it as the frontend
  CN Web host.

## DockerfileCN

Keep `rendering/DockerfileCN` aligned with `rendering/Dockerfile` unless there is
a clear CN deployment requirement. Expected CN-specific differences include Ali
Cloud base images, registry, and deployment platform requirements.

When public build-time env args are added to `rendering/Dockerfile`, check
whether `rendering/DockerfileCN` needs the same args.

## Environment Handling

`NEXT_PUBLIC_*` values are build-time values for client/browser code. If CN needs
different public values from Global, CN must build a CN-specific image with those
build args.

Server-side and secret env values can still be runtime envs when the server code
reads them from `process.env`.
