// priority: 197

import { inputFromString } from "../_helperFunctions";
import { addDamageShapeless, idfyItem } from "../_helperFunctions";

export function setRecipesXtraArrows(event: any) {
	function addSaw(output: string, count: number, ingredient: string) {
		event
			.custom({
				type: "immersiveengineering:sawmill",
				result: { item: output, count: count },
				input: inputFromString(ingredient),
				secondaries: [],
				energy: 200,
			})
			.id(`setsu:xarrows/saw/${idfyItem(ingredient)}/to/${idfyItem(output)}`);
		event
			.custom({
				type: "create:cutting",
				results: [
					{
						item: output,
						count: count,
					},
				],
				processingTime: 50,
				ingredients: [inputFromString(ingredient)],
			})
			.id(
				`setsu:create/cutting/${idfyItem(ingredient)}/to/${idfyItem(output)}`,
			);
	}

	function addFletch(count: number, ingredient: string) {
		addDamageShapeless(event, `${count}x tfc_items:arrow_fletch`, [
			ingredient,
			"#tfc:knives",
		]);
		addSaw("tfc_items:arrow_fletch", count + 2, ingredient);
	}

	event.remove({ output: "tfc_items:arrow_fletch" });
	addFletch(3, "minecraft:feather");
	addFletch(2, "minecraft:paper");
	addSaw("tfc_items:arrow_fletch", 5, "#forge:sheets");

	event.remove({ id: "xtraarrows:headless_arrow" });
	event
		.shapeless("xtraarrows:headless_arrow", [
			"#forge:arrow_fletch",
			"#forge:arrow_shaft",
		])
		.id(`setsu:xarrows/headless_arrow`);

	// Basics ////////////////////////////////////////////////////////////////////

	event.remove({ id: "minecraft:arrow" });
	event.remove({ id: "xtraarrows:flint_arrow2" });
	event
		.shapeless("4x minecraft:arrow", [
			"xtraarrows:headless_arrow",
			"minecraft:flint",
		])
		.id("setsu:xarros/flint_arrow");

	event.remove({ id: "xtraarrows:iron_arrow2" });
	event
		.shapeless("4x xtraarrows:iron_arrow", [
			"xtraarrows:headless_arrow",
			"minecraft:iron_nugget",
		])
		.id("setsu:xarros/iron_arrow");

	event.remove({ id: "xtraarrows:golden_arrow2" });
	event
		.shapeless("4x xtraarrows:golden_arrow", [
			"xtraarrows:headless_arrow",
			"minecraft:gold_nugget",
		])
		.id("setsu:xarros/golden_arrow");

	event.remove({ id: "xtraarrows:diamond_arrow2" });
	event
		.shapeless("4x xtraarrows:diamond_arrow", [
			"xtraarrows:headless_arrow",
			"#forge:gems",
		])
		.id("setsu:xarros/diamond_arrow");

	event.remove({ id: "xtraarrows:netherite_arrow2" });
	event
		.shapeless("4x xtraarrows:netherite_arrow", [
			"xtraarrows:headless_arrow",
			"kubejs:metal/nugget/black_steel",
		])
		.id("setsu:xarros/netherite_arrow");

	event.remove({ id: "supplementaries:soap/tipped_arrow" });
	addDamageShapeless(event, "minecraft:arrow", [
		"#setsu:arrow",
		"supplementaries:soap",
	]);

	event.remove({ id: "minecraft:spectral_arrow" });
	event
		.shapeless("minecraft:spectral_arrow", [
			"#setsu:arrow",
			"minecraft:glowstone_dust",
		])
		.id("setsu:minecraft/spectral_arrow");

	// Advanced Arrows ///////////////////////////////////////////////////////////

	function doAdvancedArrow(type: string, inputItem: string) {
		["flint", "iron", "golden", "diamond", "netherite"].forEach((material) => {
			const arrow =
				material == "flint"
					? "minecraft:arrow"
					: `xtraarrows:${material}_arrow`;
			const output = `xtraarrows:${material}_${type}_arrow`;

			event.remove({ id: output });
			event
				.shapeless(output, [arrow, inputItem])
				.id(`setsu:xarrows/${idfyItem(output)}`);
		});
	}

	doAdvancedArrow("atlantean", "minecraft:prismarine_shard");
	doAdvancedArrow("slime", "#forge:slimeballs");
	doAdvancedArrow("vexing", "xtraarrows:vex_wing");
	doAdvancedArrow("gravity", "xtraarrows:gravity_controller");
	doAdvancedArrow("magnetic", "xtraarrows:magnet_kit");

	event.remove({ id: "xtraarrows:padded_arrow2" });

	event.replaceInput(
		{ id: "xtraarrows:cupids_arrow" },
		"minecraft:wheat",
		"#forge:crops",
	);

	event.replaceInput(
		{ id: "xtraarrows:apple_arrow" },
		"minecraft:apple",
		"#tfc:foods/fruits",
	);

	event.remove({ id: "xtraarrows:extinguishing_arrow" });
	event
		.shapeless("xtraarrows:extinguishing_arrow", [
			"xtraarrows:headless_arrow",
			Item.of("minecraft:potion", {
				Potion: "minecraft:water",
			}).weakNBT(),
		])
		.id(`setsu:xarrows/extinguishing_arrow`);

	// Arrow Tips ////////////////////////////////////////////////////////////////

	event.remove({ id: "xtraarrows:arrow_padding" });
	event
		.shapeless("64x xtraarrows:arrow_padding", ["#minecraft:wool"])
		.id(`setsu:xarrows/arrow_padding`);

	event.remove({ id: "xtraarrows:magnet_kit" });
	event
		.shaped("8x xtraarrows:magnet_kit", ["M ", " M"], {
			M: "tfcorewashing:pellet_magnetite",
		})
		.id(`setsu:xarrows/magnet_kit`);

	event.remove({ id: "xtraarrows:gravity_controller" });
	event
		.shaped("8x xtraarrows:gravity_controller", ["XMX", "GXG", "XMX"], {
			X: "xtraarrows:magnet_kit",
			M: "kubejs:metal/nugget/black_steel",
			G: "#forge:gems",
		})
		.id(`setsu:xarrows/gravity_controller`);

	event.remove({ id: "xtraarrows:tnt_arrow_lining" });
	event
		.shapeless("12x xtraarrows:tnt_arrow_lining", ["3x minecraft:tnt"])
		.id(`setsu:xarrows/tnt_arrow_lining`);

	event.remove({ id: "xtraarrows:copper_arrow_lining" });
	event
		.shapeless("xtraarrows:copper_arrow_lining", ["minecraft:lightning_rod"])
		.id(`setsu:xarrows/copper_arrow_lining`);

	event.remove({ id: "xtraarrows:breeding_ointment" });
	event
		.shaped("9x xtraarrows:breeding_ointment", ["BFB", "FHF", "BSB"], {
			B: "xtraarrows:empty_ointment_bottle",
			F: "#forge:food",
			H: "#forge:honey",
			S: "#forge:seeds",
		})
		.id(`setsu:xarrows/breeding_ointment`);

	event.remove({ id: "xtraarrows:empty_ointment_bottle" });
	event
		.shaped("16x xtraarrows:empty_ointment_bottle", ["G G", " G "], {
			G: "#forge:glass/bottle",
		})
		.id(`setsu:xarrows/empty_ointment_bottle`);
}
