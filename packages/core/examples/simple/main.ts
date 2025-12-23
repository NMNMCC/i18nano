import {Internationalization} from "../../src/main.js"
import {begin} from "../../src/helpers/match.js"
import {pick} from "../../src/helpers/load.js"

export const i18n = new Internationalization(
	{
		match: begin("zh-CN"),
		load: pick("default", () => import("./languages/zh-CN.js"))
	},
	{
		match: begin("en-US"),
		load: pick("default", () => import("./languages/en-US.js"))
	}
)

{
	;(await i18n.get("en-US")).hello // "Hello, World!"
	;(await i18n.get("zh-CN")).hello // "你好，世界！"
	;(await i18n.get("zh-CN")).price(100) // "¥100"
}
