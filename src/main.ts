import { world, type PlayerJoinAfterEvent } from "@minecraft/server";

world.setDynamicProperty(
    "Bedrock World Editor - Player Name Saver v1.0.0",
    "This dynamic property data stores mappings of player UUIDs to player names, allowing Bedrock World Editor to display player names."
);

world.afterEvents.playerJoin.subscribe((event: PlayerJoinAfterEvent): void => {
    world.setDynamicProperty(`playerName:${event.playerId}`, event.playerName);
});

for (const player of world.getAllPlayers()) {
    if (!player.isValid()) continue;
    world.setDynamicProperty(`playerName:${player.id}`, player.name);
}
