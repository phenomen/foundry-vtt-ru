import {
  registerCompendiumTranslations,
  resolveTranslatedItemName,
  translateItemListConverter,
} from "#helpers";

// Effects with these keys set the class of a character or ship.
// Sheets match it against `system.class` of items, so both must resolve to the same name.
const CLASS_KEYS = new Set(["system.character_class", "system.ship_class"]);

export function registerBabeleTranslations(babele) {
  registerCompendiumTranslations(babele, "scum-and-villainy");
}

export function registerBabeleConverters(babele) {
  babele.registerConverters({
    translateItemList: translateItemListConverter,

    translateItemName: {
      translate(context) {
        const { value: name, translation: fieldTranslation, runtime } = context;

        if (!name || typeof name !== "string") {
          return name;
        }

        return resolveTranslatedItemName(name, { fieldTranslation, runtime });
      },
    },

    translateEffects: {
      translate(context) {
        const { value: effects, runtime } = context;
        if (!effects?.length) {
          return effects;
        }

        return effects.map((effect) => {
          const translated = foundry.utils.duplicate(effect);
          const changes = translated.system?.changes ?? translated.changes;
          if (!changes?.length) {
            return translated;
          }

          for (const change of changes) {
            if (CLASS_KEYS.has(change.key) && typeof change.value === "string") {
              change.value = resolveTranslatedItemName(change.value, { runtime });
            }
          }

          return translated;
        });
      },
    },
  });
}
