// priority: 1000

import { RawCookedMeatPair } from "../Extras/CustomFoods";

export function idfyItem(item: string) {
	return item
		.replace(":", ".")
		.replace("/", ".")
		.replace("#", "tag_")
		.replace(" ", "-");
}

export function addCreateMixing(
	recipesEvent: any,
	output: any,
	ingredients: any,
) {
	recipesEvent
		.custom({
			type: "create:mixing",
			results: [output],
			ingredients: ingredients,
		})
		.id(
			output.item
				? `setsu:create/mixing/${output.item.replace(":", ".").replace("/", ".")}`
				: `setsu:create/mixing/${output.fluid.replace(":", ".").replace("/", ".")}`,
		);
}

export function tfcBucketRecipes(
	recipesEvent: any,
	output: any,
	count: number,
	fluid: any,
	amount: number,
	input: any,
) {
	recipesEvent.remove({ output: output });
	let totalInput = [];
	for (let i = 1; i <= 8; ++i) {
		totalInput = totalInput.concat(input);
		recipesEvent
			.shapeless(
				`${i * count}x ${output}`,
				[
					{
						type: "tfc:fluid_item",
						fluid_ingredient: {
							ingredient: fluid,
							amount: i * amount,
						},
					},
				].concat(totalInput),
			)
			.id(`setsu:firmalife/${output.replace(`:`, `/`)}_${i}_manual_only`);
	}

	addCreateMixing(
		recipesEvent,
		{
			item: output,
			count: count,
		},
		[
			{
				fluid: fluid,
				amount: amount,
			},
			input,
		],
	);
}

type VanillaShapedKey = Record<string, KjsItemOrItemTag>;
export function addDamageShaped(
	recipesEvent: any,
	output: KjsItemStack,
	grid: [string] | [string, string] | [string, string, string],
	ingredients: VanillaShapedKey,
) {
	recipesEvent.recipes.tfc
		.damage_inputs_shaped_crafting(
			recipesEvent.recipes.minecraft.crafting_shaped(output, grid, ingredients),
		)
		.id(
			`setsu:tfc/damage/${(output as string).replace(":", ".").replace("/", ".").replace(" ", "_")}`,
		);
}

export function addDamageShapeless(
	recipesEvent: any,
	output: KjsItemStack,
	ingredients: KjsItemOrItemTagStack | KjsItemOrItemTagStack[],
) {
	recipesEvent.recipes.tfc
		.damage_inputs_shapeless_crafting(
			recipesEvent.recipes.minecraft.crafting_shapeless(output, ingredients),
		)
		.id(
			`setsu:tfc/damage/${idfyItem(output as string)}/from/${idfyItem(ingredients[0])}`,
		);
}

export function newRawToCookedMeatRecipe(
	recipesEvent: any,
	meats: RawCookedMeatPair,
	cookTemperature?: number,
	destroyTemperature?: number,
) {
	if (!cookTemperature) cookTemperature = 200;
	if (!destroyTemperature) destroyTemperature = 900;
	recipesEvent.recipes.tfc
		.heating(meats.raw.id, cookTemperature)
		.resultItem(meats.cooked.id)
		.id(
			`setsu:all/cooking/${(meats.cooked.id as string).substring((meats.cooked.id as string).indexOf(":") + 1)}`,
		);
	recipesEvent.recipes.tfc
		.heating(meats.cooked.id, destroyTemperature)
		.id(
			`setsu:all/cooking/${(meats.cooked.id as string).substring((meats.cooked.id as string).indexOf(":") + 1)}_overdone`,
		);
}

export const inputFromString = (input: string) =>
	input[0] == "#" ? { tag: input.slice(1) } : { item: input };
