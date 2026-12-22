// priority: 198

import { $RecipesEventJS } from "packages/dev/latvian/mods/kubejs/recipe/$RecipesEventJS";
import { ItemCol } from "../../../HelpCollections/ItemCollections";

export function setRecipesCreateRailways(event: $RecipesEventJS) {
	event.replaceInput(
		{ mod: "railways" },
		"minecraft:campfire",
		"#tfc:firepit_fuel",
	);
	event.shaped("railways:slashed_locometal", [" N ", "NIN", " N "], {
		N: "minecraft:iron_nugget",
		I: "create:industrial_iron_block",
	});

	/**
	 * Rails
	 */

	function newTrackNormal(wood: string) {
		event
			.custom({
				type: "create:sequenced_assembly",
				ingredient: { item: `tfc:wood/planks/${wood}_slab` },
				loops: 1,
				results: [{ item: `railways:track_tfc_${wood}`, count: 4 }],
				sequence: [
					{
						type: "create:deploying",
						ingredients: [
							{ item: `railways:track_incomplete_tfc_${wood}` },
							[{ tag: "forge:rods/wrought_iron" }, { tag: "forge:rods/zinc" }],
						],
						results: [{ item: `railways:track_incomplete_tfc_${wood}` }],
					},
					{
						type: "create:deploying",
						ingredients: [
							{ item: `railways:track_incomplete_tfc_${wood}` },
							[{ tag: "forge:rods/wrought_iron" }, { tag: "forge:rods/zinc" }],
						],
						results: [{ item: `railways:track_incomplete_tfc_${wood}` }],
					},
					{
						type: "create:pressing",
						ingredients: [{ item: `railways:track_incomplete_tfc_${wood}` }],
						results: [{ item: `railways:track_incomplete_tfc_${wood}` }],
					},
				],
				transitionalItem: { item: `railways:track_incomplete_tfc_${wood}` },
			})
			.id(`setsu:railways/track_tfc_${wood}`);
	}
	function newTrackNarrow(wood: string) {
		event
			.custom({
				type: "create:sequenced_assembly",
				ingredient: { item: `tfc:wood/planks/${wood}_slab` },
				loops: 1,
				results: [{ item: `railways:track_tfc_${wood}_narrow`, count: 4 }],
				sequence: [
					{
						type: "create:cutting",
						ingredients: [
							{ item: `railways:track_incomplete_tfc_${wood}_narrow` },
						],
						results: [{ item: `railways:track_incomplete_tfc_${wood}_narrow` }],
					},
					{
						type: "create:deploying",
						ingredients: [
							{ item: `railways:track_incomplete_tfc_${wood}_narrow` },
							[{ tag: "forge:rods/wrought_iron" }, { tag: "forge:rods/zinc" }],
						],
						results: [{ item: `railways:track_incomplete_tfc_${wood}_narrow` }],
					},
					{
						type: "create:pressing",
						ingredients: [
							{ item: `railways:track_incomplete_tfc_${wood}_narrow` },
						],
						results: [{ item: `railways:track_incomplete_tfc_${wood}_narrow` }],
					},
				],
				transitionalItem: {
					item: `railways:track_incomplete_tfc_${wood}_narrow`,
				},
			})
			.id(`setsu:railways/track_tfc_${wood}_narrow`);
	}

	ItemCol.tfcWoodTypes.forEach((wood) => {
		event.remove({ id: `railways:sequenced_assembly/track_tfc_${wood}` });
		newTrackNormal(wood);
		event.remove({
			id: `railways:sequenced_assembly/track_tfc_${wood}_narrow`,
		});
		newTrackNarrow(wood);
	});

	[
		"",
		"brown",
		"maroon",
		"red",
		"vermilion",
		"orange",
		"granite",
		"dripstone",
		"ochrum",
		"yellow",
		"chartreuse",
		"olive_green",
		"lime",
		"green",
		"pine_green",
		"cyan",
		"sea_green",
		"turquoise",
		"light_blue",
		"blue",
		"royal_blue",
		"purple",
		"magenta",
		"pink",
		"white",
		"diorite",
		"limestone",
		"light_gray",
		"tuff",
		"gray",
		"scorchia",
		"black",
	].forEach((color) => {
		["", "brass", "copper", "iron"].forEach((metal) => {
			var completeColor = color == "" ? "" : `${color}_`;
			var completeMetal = metal == "" ? "" : `${metal}_wrapped_`;
			event.remove({
				id: `railways:mechanical_crafting/${completeColor}${completeMetal}locometal_boiler`,
			});

			event
				.custom({
					type: "create:mechanical_crafting",
					acceptMirrored: false,
					key: {
						X: {
							tag: "tfc:buckets",
						},
						B: {
							item: `railways:${completeColor}${metal == "" ? "slashed_" : completeMetal}locometal`,
						},
						R: {
							item: "minecraft:blaze_rod",
						},
					},
					pattern: ["  B  ", " BXB ", "BRRRB", " BRB ", "  B  "],
					result: {
						count: 4,
						item: `railways:${completeColor}${completeMetal}locometal_boiler`,
					},
				})
				.id(`setsu:railways/${completeColor}${completeMetal}locometal_boiler`);

			// event.recipes.create
			// 	.mechanical_crafting(
			// 		`railways:${completeColor}${completeMetal}locometal_boiler`,
			// 		[
			// 			"  B  ",
			// 			" BXB ",
			// 			"BRRRB",
			// 			" BRB ",
			// 			"  B  "
			// 		],
			// 		{
			// 			B: `railways:${completeColor}${metal == "" ? "slashed" : completeMetal}_locometal`,
			// 			X: "#tfc:buckets",
			// 			R: "minecraft:blaze_rod",
			// 		},
			// 	)
			// 	.id(`setsu:railways/${completeColor}${completeMetal}locometal_boiler`);
		});
	});
}
