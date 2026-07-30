"Initially inheritance was sufficient because the weapon behaviors were well-defined and relatively limited. If the system became more complex, I'd likely move toward composition by separating behaviors like attack pattern, damage calculation, status effects and range into independent components that could be mixed and matched."

"Initially inheritance was sufficient because the weapon behaviors were well-defined and relatively limited. If the system became more complex, I'd likely move toward composition by separating behaviors like attack pattern, damage calculation, status effects and range into independent components that could be mixed and matched."


"I'd probably move away from relying solely on inheritance and use a composition-based design. I'd still keep a base Weapon class responsible for common functionality like equipping, cooldowns and attack execution, but I'd separate features like runes, buffs and passive abilities into independent components or ScriptableObjects.

The weapon would simply hold collections of these components—for example a list of equipped runes, a list of passive abilities and a list of temporary buffs. During an attack, the weapon would iterate through these components and allow each one to modify the attack or apply additional effects.

This way, adding a new rune or passive ability wouldn't require modifying existing weapon classes. Designers could create new assets and configure them directly in the editor."