export default function (c) {
	c.addLiquidTag("probe", function (engine) {
		return {
			render: () => engine.parseAndRender("{% if '' %}T{% else %}F{% endif %}"),
		};
	});
}
