// priority: 1

(Platform as any).mods.kubejs.name = "Setsu Tea Party";
StartupEvents.registry("item", (event) => {
	// event.create("misc/silk_cocoon");
	// event.create("bismuth_bronze_nugget");
	// event.create("metal/ingot/high_carbon_purple_steel");
	// event.create("metal/ingot/purple_steel");
	// event.create("metal/double_ingot/purple_steel");
	event
		.create("metal/nugget/black_steel")
		.displayName("Black Steel Nugget")
		.maxStackSize(64);
});
