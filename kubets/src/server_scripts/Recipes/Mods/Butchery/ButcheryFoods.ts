// priority: 199

import { butcherMeatDict } from "../../../Extras/Mods/ButcheryFoodData";
import { newRawToCookedMeatRecipe } from "../../_helperFunctions";

export function doButcheryFoods(event: any) {
	butcherMeatDict.forEach((meat) => {
		newRawToCookedMeatRecipe(event, meat);
	});
}
