import {build} from "tsdown"

await build({entry: ["./src/main.ts"], format: "esm", dts: true, clean: true})
