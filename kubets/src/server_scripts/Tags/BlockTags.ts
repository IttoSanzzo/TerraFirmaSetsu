//priority: 498

import { TagEventProbe } from "packages/moe/wolfgirl/probejs/generated/TagEventProbe";
import { ItemCol } from "../HelpCollections/ItemCollections";

export function setBlockTags(
	event: TagEventProbe<Special.BlockTag, Special.Block>,
) {
	console.log("Setsu Tag Block Start!");

	event.add("copycats:copycat", [
		"create:copycat_step",
		"create:copycat_panel",
		"railways:copycat_headstock",
		"railways:copycat_headstock_buffer",
		"railways:copycat_headstock_link_and_pin",
		"railways:copycat_headstock_link_and_pin_linkless",
		"railways:copycat_headstock_knuckle_coupler",
		"railways:copycat_headstock_split_knuckle_coupler",
		"railways:copycat_headstock_screwlink_coupler",
		"copycats:copycat_block",
		"copycats:copycat_slab",
		"copycats:copycat_stais",
		"copycats:copycat_vertical_stais",
		"copycats:copycat_fence",
		"copycats:copycat_wall",
		"copycats:copycat_vertical_step",
		"copycats:copycat_beam",
		"copycats:copycat_slice",
		"copycats:copycat_vertical_slice",
		"copycats:copycat_corner_slice",
		"copycats:copycat_ghost_block",
		"copycats:copycat_layer",
		"copycats:copycat_half_panel",
		"copycats:copycat_pane",
		"copycats:copycat_flat_pane",
		"copycats:copycat_byte",
		"copycats:copycat_byte_panel",
		"copycats:copycat_board",
		"copycats:copycat_catwalk",
		"copycats:copycat_box",
		"copycats:copycat_half_layer",
		"copycats:copycat_vertical_half_layer",
		"copycats:copycat_stacked_half_layer",
		"copycats:copycat_slope",
		"copycats:copycat_vertical_slope",
		"copycats:copycat_slope_layer",
		"copycats:copycat_door",
		"copycats:copycat_iron_door",
		"copycats:copycat_sliding_door",
		"copycats:copycat_folding_door",
		"copycats:copycat_trapdoor",
		"copycats:copycat_iron_trapdoor",
		"copycats:copycat_fence_gate",
		"copycats:copycat_wooden_button",
		"copycats:copycat_stone_button",
		"copycats:copycat_wooden_pressure_plate",
		"copycats:copycat_stone_pressure_plate",
		"copycats:copycat_light_weighted_pressure_plate",
		"copycats:copycat_heavy_weighted_pressure_plate",
		"copycats:copycat_ladder",
		"copycats:copycat_fluid_pipe",
		"copycats:copycat_shaft",
		"copycats:copycat_cogwheel",
		"copycats:copycat_large_cogwheel",
	]);

	ItemCol.tfcDirtTypes.forEach((type) => {
		["tfc:grass/", "tfc:dirt/", "tfc:mud/"].forEach((block) => {
			event.add("minecraft:dirt", `${block}${type}`);
			event.add("botania:terraformable", `${block}${type}`);
			event.add("mna:construct_plantable_grass", `${block}${type}`);
		});
	});
	event.add("forge:sand", "accommodation_:acacia_lantern");
	event.add("minecraft:farmland", ["#tfc:farmland"]);
	event.add("mna:construct_plantable_farmland", "#minecraft:farmland");

	event.get("create:passive_boiler_heaters").add("#forge:magma");
	event.add("farmersdelight:heat_sources", [
		"firmalife:cured_oven_bottom",
		"firmalife:insulated_oven_bottom",
		"firmalife:cured_rustic_oven_bottom",
		"firmalife:insulated_rustic_oven_bottom",
		"firmalife:cured_tile_oven_bottom",
		"firmalife:insulated_tile_oven_bottom",
		"firmalife:cured_stone_oven_bottom",
		"firmalife:insulated_stone_oven_bottom",
		"kaleidoscope_cookery:stove",
	]);

	function addToInsulation(block: string) {
		event.add("firmalife:oven_insulation", block);
		event.add("tfc:forge_insulation", block);
	}

	[
		"firmalife:sealed_bricks",
		"#tfc:rock/bricks",
		"tfc:charcoal_forge",
		"tfc:charcoal_pile",
		"minecraft:bricks",
		"minecraft:brick_stairs",
		"#chipped:stone",
		"#chipped:cobblestone",
		"firmalife:cured_oven_bottom",
		"firmalife:cured_rustic_oven_bottom",
		"firmalife:cured_tile_oven_bottom",
		"firmalife:cured_stone_oven_bottom",
		"firmalife:insulated_oven_bottom",
		"firmalife:insulated_rustic_oven_bottom",
		"firmalife:insulated_tile_oven_bottom",
		"firmalife:insulated_stone_oven_bottom",
		"kaleidoscope_cookery:stove",
		"#copycats:copycat",
	].forEach(addToInsulation);

	ItemCol.tfcStoneTypes.forEach((stone) => {
		addToInsulation(`tfc:rock/bricks/${stone}`);
		addToInsulation(`tfc:rock/cracked_bricks/${stone}_stairs`);
		addToInsulation(`tfc:rock/bricks/${stone}_stairs`);
		addToInsulation(`tfc:rock/smooth/${stone}_stairs`);
		addToInsulation(`tfc:rock/smooth/${stone}_slab`);
	});

	// TODO: hexerei:crow_harvestable check if really exists
	ItemCol.tfcAllCrops.forEach((crop) => {
		event.add("mna:construct_harvestables", `tfc:crop/${crop}`);
		event.add("mna:construct_harvestables", `tfc:dead_crop/${crop}`);
		event.add("hexerei:crow_harvestable" as any, `tfc:crop/${crop}`);
		event.add("hexerei:crow_harvestable" as any, `tfc:dead_crop/${crop}`);
	});
	event.add("mna:construct_harvestables", [
		"hexerei:belladonna_flower",
		"hexerei:mandrake_flower",
		"hexerei:yellow_dock_bush",
		"hexerei:mugwort_bush",
	]);

	ItemCol.tfcWoodTypes.forEach((wood) => {
		event.add("mca:chests", [`tfc:wood/chest/${wood}`]);
		event.add("c:chest", [`tfc:wood/chest/${wood}`]);
		event.remove("immersiveengineering:buzzsaw/tree_blacklist", [
			`dttfc:${wood}_branch`,
		]);
		[
			`tfc:${wood}_logs`,
			"minecraft:completes_find_tree_tutorial",
			"tfc:mineable_with_hammer",
			"tfc:logs_that_log",
			"tfc:scraping_surface",
			"minecraft:lava_pool_stone_cannot_replace",
			"minecraft:logs",
			"minecraft:mineable/axe",
			"tfc:mineable_with_blunt_tool",
			"mna:logs",
			"minecraft:mineable/axe",
			"tfc:mineable_with_blunt_tool",
			"mna:logs",
			"simpleplanes:plane_materials",
			"minecraft:parrots_spawnable_on",
			"tfc:creeping_plantable_on",
		].forEach((tag) => {
			event.add(tag, [`dttfc:${wood}_branch`]);
		});
		[
			"minecraft:prevent_mob_spawning_inside",
			"tfc:mineable_with_knife",
			"mna:construct_walk_through",
			"tfcastikorcarts:mineable_plow_hoe",
			"tfcastikorcarts:mineable_plow_scythe",
			"iceandfire:myrmex_harvestables",
			"tfc:mineable_with_scythe",
			"supplementaries:map_tint_generic",
			"ad_astra:passes_flood_fill",
			"ad_astra:destroyed_in_space",
			"forge:mineable/sickle",
			"mna:leaves",
			"mna:gust_destructible_blocks",
			"minecraft:replaceable_by_trees",
			"tfc:seasonal_leaves",
			"minecraft:completes_find_tree_tutorial",
			"framedblocks:frameable",
			"botania:horn_of_the_canopy_breakable",
			"create:fan_transparent",
			"tfc:mineable_with_sharp_tool",
			"minecraft:leaves",
			"minecraft:mineable/hoe",
			"minecraft:lava_pool_stone_cannot_replace",
			"supplementaries:hang_from_ropes",
			"minecraft:parrots_spawnable_on",
			"dynamictrees:foliage",
			"minecraft:sword_efficient",
			"parcool:hide_able",
			"tfcastikorcarts:mineable_plow_knife",
		].forEach((tag) => {
			event.add(tag, [`dttfc:${wood}_leaves`]);
		});
	});

	event.add("minecraft:anvil", "#tfc:anvils");

	/// OldOnes

	event.add("tfc:can_trigger_collapse", "beyond_earth:mars_stone");
	event.add("tfc:can_trigger_collapse", "beyond_earth:moon_stone");
	event.add("tfc:can_trigger_collapse", "beyond_earth:mercury_stone");
	event.add("tfc:can_trigger_collapse", "beyond_earth:infernal_spire_block");
	event.add("tfc:can_trigger_collapse", "beyond_earth:venus_stone");
	event.add("tfc:can_trigger_collapse", "beyond_earth:venus_sandstone");
	event.add("tfc:can_start_collapse", "beyond_earth:mars_stone");
	event.add("tfc:can_start_collapse", "beyond_earth:moon_stone");
	event.add("tfc:can_start_collapse", "beyond_earth:mercury_stone");
	event.add("tfc:can_start_collapse", "beyond_earth:infernal_spire_block");
	event.add("tfc:can_start_collapse", "beyond_earth:venus_stone");
	event.add("tfc:can_start_collapse", "beyond_earth:venus_sandstone");
	event.add("tfc:can_trigger_collapse", "minecraft:basalt");
	event.add("tfc:can_trigger_collapse", "minecraft:blackstone");
	event.add("tfc:can_trigger_collapse", "minecraft:magma_block");
	event.add("forge:magma", "tfc:rock/magma/basalt");
	event.add("forge:magma", "tfc:rock/magma/granite");
	event.add("forge:magma", "tfc:rock/magma/diorite");
	event.add("forge:magma", "tfc:rock/magma/gabbro");
	event.add("forge:magma", "tfc:rock/magma/rhyolite");
	event.add("forge:magma", "tfc:rock/magma/andesite");
	event.add("forge:magma", "tfc:rock/magma/dacite");
	event.add("tfc:can_landslide", "beyond_earth:mars_sand");
	event.add("tfc:can_landslide", "beyond_earth:venus_sand");
	event.add("tfc:can_landslide", "beyond_earth:moon_sand");
	// event.add("create:passive_boiler_heaters", "#forge:magma");

	// End.
	console.log("Setsu Tag Block End!");
}
