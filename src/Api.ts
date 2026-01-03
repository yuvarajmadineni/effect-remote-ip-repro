import { HttpApi, HttpApiEndpoint, HttpApiGroup } from "@effect/platform"
import { Schema } from "effect"

const IpResponse = Schema.Struct({
  ip: Schema.OptionFromNullOr(Schema.String),
  headers: Schema.Record({ key: Schema.String, value: Schema.String })
})

export class IpGroup extends HttpApiGroup.make("ip").add(
  HttpApiEndpoint.get("getIp", "/ip").addSuccess(IpResponse)
) {}

export class Api extends HttpApi.make("api").add(IpGroup) {}
