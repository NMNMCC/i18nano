export default {
	hello: "Hello, World!",
	goodbye: "Goodbye!",
	price: (amount: number) => `$${amount}`
} satisfies typeof import("./zh-CN.js").default
