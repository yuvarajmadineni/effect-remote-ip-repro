import { HttpApiBuilder } from "@effect/platform"
import { NodeHttpServer, NodeRuntime } from "@effect/platform-node"
import { Layer } from "effect"
import * as Http from "node:http"
import { Api } from "./Api.js"
import { ApiLive } from "./ApiLive.js"

const ServerLive = NodeHttpServer.layer(() => Http.createServer(), { port: 3000 })

const HttpLive = HttpApiBuilder.serve().pipe(
  Layer.provide(ApiLive),
  Layer.provide(ServerLive)
)

Layer.launch(HttpLive).pipe(NodeRuntime.runMain)
