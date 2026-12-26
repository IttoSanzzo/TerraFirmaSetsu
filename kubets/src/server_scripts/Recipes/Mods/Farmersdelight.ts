// priority: 198

import { setNewTfcFood } from "../../Extras/_helperFunctions";
import { ItemCol } from "../../HelpCollections/ItemCollections";

export function setRecipesFarmersDelight(event: any) {
	event.remove({ id: "farmersdelight:stove" });
	event.remove({ id: `farmersdelight:rice_bale` });
	event.remove({ id: `farmersdelight:organic_compost_from_tree_bark` });

	ItemCol.allVanillaWoodTypes.forEach((wood) => {
		event.remove({ id: `farmersdelight:${wood}_cabinet` });
	});
	event.remove({ id: `farmersdelight:bamboo_cabinet` });
	event.remove({ id: `farmersdelight:wheat_dough_from_water` });

	event.recipes.tfc
		.anvil("farmersdelight:golden_knife", "tfc:metal/ingot/gold", [
			"hit_last",
			"draw_second_last",
			"draw_third_last",
		])
		.tier(1)
		.id("setsu:farmersdelight/golden_knife");

	event.recipes.tfc
		.anvil("farmersdelight:netherite_knife", "tfc:metal/ingot/black_steel", [
			"hit_last",
			"draw_second_last",
			"draw_third_last",
		])
		.tier(5)
		.id("setsu:farmersdelight/netherite_knife");

	// event
	// 	.shaped("farmersdelight:skillet", ["GS ", "LRX"], {
	// 		G: "tfc:glue",
	// 		L: "tfc_items:leather_strip",
	// 		R: "firmalife:metal/rod/stainless_steel",
	// 		X: "firmalife:metal/double_sheet/stainless_steel",
	// 		S: "tfc_items:stainless_steel_stamen",
	// 	})
	// 	.id("setsu:farmersdelight/skillet");

	event.replaceOutput(
		{ id: "survivorsdelight:crafting/skillet/farmer" },
		"survivorsdelight:skillet/farmer",
		"farmersdelight:skillet",
	);
}

export function setCustomFoodsFarmersDelight(event: any) {
	setNewTfcFood(event, {
		id: "farmersdelight:pumpkin_slice",
		foodData: {
			saturation: 1,
			water: 6,
			hunger: 4,
			fruit: 0.9,
		},
	});
}
