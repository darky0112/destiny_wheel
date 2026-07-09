const data = {
    race: ["Human", "Angel", "Fallen Angel", "Demon", "Dragonkin", "Celestial", "Necromancer", "Beastkin", "Voidborn", "Elemental", "Dominion", "Fae", "Vampire", "Werewolf", "Ghost", "Titan", "Archon", "Revenant", "Seraph", "Demi-God", "Cyborg", "Mutant", "Psionic", "Alchemist", "Runebound", "Aetherborn"],
    
    effect: ["Strength", "Intelligence", "Speed", "Vitality", "Charisma", "Luck", "Defense", "Agility", "Wisdom", "Perception", "Endurance", "Precision", "Stealth", "Resilience", "Focus", "Dexterity", "Power", "Might", "Cunning", "Clarity", "Reflex", "Stamina", "Aura", "Spirit", "Willpower"],
    
    weapon: {
        has: ["Yes", "No"],
        types: ["Sword", "Greatsword", "Spear", "Halberd", "Bow", "Crossbow", "Staff", "Wand", "Daggers", "Gauntlets", "Scythe", "Gun", "Rifle", "Cannon", "Whip", "Chain", "Shield", "Claws", "Katana", "Axe", "Hammer", "Flail", "Trident", "Chakram", "Boomerang", "Orb"],
        durability: ["Fragile", "Sturdy", "Reinforced", "Indestructible", "Ethereal", "Living", "Cursed", "Blessed", "Ancient", "Pristine", "Damaged", "Regenerating", "Unbreakable", "Crystal", "Obsidian", "Adamant", "Titanium", "Mythril", "Void-Touched", "Starforged", "Dragonbone", "Phoenix-Feather", "Celestial", "Demonic", "Runed", "Temporal"],
        fighting: ["Melee", "Ranged", "Magic", "Hybrid", "Support", "AoE", "Single-Target", "Summoning", "Enchanted", "Cursed", "Holy", "Dark", "Elemental", "Psychic", "Time", "Space", "Gravity", "Sound", "Light", "Shadow", "Blood", "Poison", "Ice", "Fire", "Lightning", "Wind"]
    },
    
    specialAbility: {
        has: ["Yes", "No"],
        types: ["Fire", "Ice", "Lightning", "Shadow", "Light", "Time", "Gravity", "Blood", "Nature", "Wind", "Earth", "Water", "Sound", "Mind", "Illusion", "Teleportation", "Healing", "Barrier", "Summoning", "Enhancement", "Curse", "Blessing", "Void", "Chaos", "Order", "Creation", "Destruction", "Fate", "Soul", "Dream"]
    },
    
    redemptionPet: {
        has: ["Yes", "No"],
        types: ["Wolf", "Dragon", "Phoenix", "Spirit", "Golem", "Familiar", "Griffin", "Unicorn", "Kitsune", "Cerberus", "Wyvern", "Serpent", "Raven", "Fox", "Cat", "Panther", "Tiger", "Lion", "Bear", "Eagle", "Owl", "Bat", "Spider", "Scorpion", "Turtle", "Kraken"]
    },
    
    alignment: ["Hero", "Villain", "Anti-Hero"],
    
    weakness: ["Fear of Fire", "Fear of Darkness", "Fear of Heights", "Fear of Water", "Fear of Crowds", "Fear of Betrayal", "Fear of Failure", "Fear of Death", "Fear of Magic", "Fear of Technology", "Fear of Love", "Fear of Loneliness", "Fear of the Unknown", "Fear of God", "Fear of Demons", "Fear of Light", "Fear of Sound", "Fear of Blood", "Fear of Chains", "Fear of Truth", "None", "Fear of Time", "Fear of Gravity", "Fear of Ice", "Fear of Lightning", "Fear of Shadows", "Fear of Silence", "Fear of Memory"]
};

function spinWheel(id, options) {
    const wheel = document.getElementById(id);
    const spins = Math.floor(Math.random() * 360) + 720 * 4;
    wheel.style.transform = `rotate(${spins}deg)`;
    return options[Math.floor(Math.random() * options.length)];
}

document.getElementById('spin-btn').addEventListener('click', () => {
    const result = {};
    
    result.race = spinWheel('race-wheel', data.race);
    result.effect = spinWheel('effect-wheel', data.effect);
    
    const hasWeapon = spinWheel('weapon-wheel', data.weapon.has);
    if(hasWeapon === "Yes") {
        result.weapon = `${spinWheel('weapon-wheel', data.weapon.types)} | ${spinWheel('weapon-wheel', data.weapon.durability)} | ${spinWheel('weapon-wheel', data.weapon.fighting)}`;
    } else result.weapon = "None";
    
    const hasAbility = spinWheel('ability-wheel', data.specialAbility.has);
    if(hasAbility === "Yes") {
        result.ability = spinWheel('ability-wheel', data.specialAbility.types);
    } else result.ability = "None";
    
    const hasPet = spinWheel('pet-wheel', data.redemptionPet.has);
    if(hasPet === "Yes") {
        result.pet = spinWheel('pet-wheel', data.redemptionPet.types);
    } else result.pet = "None";
    
    result.alignment = spinWheel('align-wheel', data.alignment);
    result.weakness = spinWheel('weak-wheel', data.weakness);
    
    setTimeout(() => showResult(result), 4200);
});

function showResult(r) {
    const content = document.getElementById('result-content');
    content.innerHTML = `
        <p><b>Race:</b> ${r.race}</p>
        <p><b>Primary Effect:</b> ${r.effect}</p>
        <p><b>Weapon:</b> ${r.weapon}</p>
        <p><b>Special Ability:</b> ${r.ability}</p>
        <p><b>Redemption Pet:</b> ${r.pet}</p>
        <p><b>Alignment:</b> ${r.alignment}</p>
        <p><b>Weakness:</b> ${r.weakness}</p>
    `;
    document.getElementById('result-card').style.display = 'block';
}
