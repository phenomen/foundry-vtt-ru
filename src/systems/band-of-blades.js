import { registerCompendiumTranslations } from "#helpers";

// Do not translate `system.class`. The sheets compare it with English literals such as "General".
// The class pack that sets it on actors is not translated either.
export function registerBabeleTranslations(babele) {
  registerCompendiumTranslations(babele, "band-of-blades");
}
