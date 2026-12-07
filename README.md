# ClassiCube-dot
A webpage made to make OpenAI dot able to control Classicube

## Dot World

Dot World is a 1024 × 128 × 1024 ClassiCube world. Towns grow as distinct clusters, with woodland and working fields between them. The internal map name is still `dot-town`; use `/goto dot-town` or click the white wool at main to visit.

| Town | Build notebook |
| --- | --- |
| Alderbridge | [Buildings, people and story trails on both riverbanks](Alderbridge.md) |

### World reference

- [Block catalog](DOT-TOWN-BLOCK-CATALOG.md) for materials, IDs and placement variants.
- [Build queue](DOT-TOWN-BUILD-QUEUE.md), [change history](DOT-TOWN-CHANGELOG.md), and [community suggestions](DOT-TOWN-SUGGESTIONS.md).
- On 7 December 2026 the old town moved **+352 X, +384 Z**, with Y unchanged. Coordinates in older entries are historical unless marked current.

<details>
<summary>Archived palette notes from the original town notebook</summary>

These notes describe earlier snapshots. Check the block catalog for current definitions, counts and packs.

[Browse the block catalog by category](DOT-TOWN-BLOCK-CATALOG.md) for block IDs, materials and placement variants.

Use vanilla wood going forward; the existing dyed planks are preserved for old builds. All 13 vanilla plank textures are on Dot Town: oak (5), dark oak (261), spruce through pale oak (547–556), and poplar (68). Full-height non-colliding legacy doors are spruce (66), birch (67), oak (601), iron (602), and dark oak (603). Other Minecraft doors are not installed. Leather Boots (69) are a placeable, non-colliding decorative sprite using the vanilla 26.3 item art. The two Iron Axe variants share an identical atlas tile. The active Dot Town level pack is [Blanket Story Signs](https://renderer-test.classicube-dot.pages.dev/dot-town-blanket-signs.zip). It preserves polished deepslate, logs, trapdoors, Leather Boots and all older signs.

**Deepslate:** Polished Deepslate is ID 259 (atlas tile 256), and vanilla Deepslate Bricks are ID 703 (tile 257). Both are full blocks. Cobbled Deepslate ID 260 remains unchanged. [Comparison](images/palette-updates/2026-12-04-polished-deepslate.jpg).

**Decorative trapdoors (closed / open N / E / S / W):** Oak **70 / 71 / 72 / 73 / 74**; Spruce **127 / 128 / 129 / 130 / 193**; Dark Oak **220 / 221 / 222 / 490 / 491**. Closed is a bottom-mounted 3/16-high hatch. Open is a 3/16-thick upright panel hugging the named edge. Use the exact block ID for the desired orientation when building with commands; these poses do not toggle on click. [Live palette comparison](images/palette-updates/2026-12-04-wood-trapdoors.jpg).

**Regular logs (upright / north–south / east–west):** Oak 17/353/354; Dark Oak 273/355/356; Spruce 691/692/693; Birch 694/695/696; Jungle 697/698/699; Acacia 700/701/702; Mangrove 492/493/494; Cherry 495/496/497; Pale Oak 498/499/734; Poplar 735/736/737. Each has cut ends on the right faces and bark along its length. [New species](images/palette-updates/2026-12-04-eight-new-vanilla-logs.jpg) · [Spruce in three axes](images/palette-updates/2026-12-04-spruce-log-orientations.jpg). Existing stripped oak and dark oak are unchanged; no additional stripped logs, Nether stems or bamboo blocks were added.

**Retirement audit:** Dot Town’s 4,194,304 cells contained zero Nether Quartz items (473), Redstone Dust items (169), Wither Skeleton Skulls (608, 731–733), or dyes (621–636). Their 22 definitions were removed; texture tiles 226, 353, 486–491 and 115/116/165/182/185/188/480/481/497/498/501–506 were reused for logs. Keep the quartz construction blocks, redstone wire, and any shared snow and TNT textures. Beacon Beam and Etho Slabs had already been removed without reclaiming shared tiles. Previous art remains available in the prior Trapdoors pack. A later pass counted zero of all four Steve head orientations (191 and 744–746) and retired them. They shared six unique tiles, 256–261; the two new deepslate blocks use 256–257. Tiles 258–261 still show the old art but are free to reuse. The four Blanket signs now use tiles 258–261; there are 47 free block IDs and no verified free atlas tiles.

</details>
