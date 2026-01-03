import { HttpApiBuilder, HttpServerRequest } from "@effect/platform"
import { Effect, Layer, Option } from "effect"
import { Api } from "./Api.js"

export const IpGroupLive = HttpApiBuilder.group(
  Api,
  "ip",
  (handlers) =>
    handlers.handle("getIp", () =>
      Effect.gen(function*() {
        const request = yield* HttpServerRequest.HttpServerRequest

        const ip = request.remoteAddress
        const headersObj = request.headers

        yield* Effect.log("=== Remote Address ===")
        yield* Effect.log("IP:", Option.getOrNull(ip))

        yield* Effect.logInfo(`Client IP: ${Option.getOrNull(ip)}`)
        yield* Effect.logInfo(`Headers: ${JSON.stringify(headersObj)}`)

        return {
          ip,
          headers: headersObj as Record<string, string>
        }
      }))
)

export const ApiLive = HttpApiBuilder.api(Api).pipe(Layer.provide(IpGroupLive))
