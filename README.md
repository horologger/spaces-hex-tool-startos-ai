<p align="center">
  <img src="icon.png" alt="Spaces Hex Tool Logo" width="21%">
</p>

# Spaces Hex Tool on StartOS

> **Upstream repo:** <https://github.com/horologger/spaces-hex-tool>

A web-based utility for composing VTLV (Version-Type-Length-Value) hex strings used by the [Bitcoin Spaces Protocol](https://spacesprotocol.org/). Build structured payloads containing Nostr pubkeys, DIDs, DNS records, Bitcoin addresses, and more, then copy the result for use with `space-cli setrawfallback`.

---

## Container Runtime

| Property      | Value                             |
| ------------- | --------------------------------- |
| Image         | Custom (`dockerBuild` from source)|
| Architectures | x86_64, aarch64                   |
| Entrypoint    | `nginx -g 'daemon off;'`         |

The image is a multi-stage build: Node 22 Alpine compiles the Expo web app into static files, then nginx:alpine serves them.

## Volumes

| Volume | Mount Point | Purpose         |
| ------ | ----------- | --------------- |
| `main` | `/data`     | Persistent data |

Note: This app stores user state in browser localStorage. The server-side volume is minimal.

## Network Interfaces

| Interface | Port | Protocol | Purpose                       |
| --------- | ---- | -------- | ----------------------------- |
| Web UI    | 80   | HTTP     | Spaces Hex Tool web interface |

## Actions

None.

## Dependencies

None.

## Backups

The `main` volume is backed up.

## Health Checks

| Check         | Method              | Messages                            |
| ------------- | ------------------- | ----------------------------------- |
| Web Interface | Port listening (80) | Ready: "The web interface is ready" |

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for build instructions and development workflow.

---

## Quick Reference for AI Consumers

```yaml
package_id: spaces-hex-tool
upstream_version: 1.0.0
image: custom (dockerBuild from source)
architectures: [x86_64, aarch64]
volumes:
  main: /data
ports:
  ui: 80
dependencies: none
actions: []
health_checks:
  - port_listening: 80
backup_volumes:
  - main
```
