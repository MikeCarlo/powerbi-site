---
title: "How do you play fabCraft? A beginner's tutorial for the Fabric and Power BI RTS"
date: "2026-12-30"
authors:
  - "Mike Carlo"
categories:
  - "Power BI"
  - "Microsoft Fabric"
  - "Games"
tags:
  - "fabCraft"
  - "Power BI"
  - "Microsoft Fabric"
  - "OneLake"
  - "Real-Time Strategy"
  - "Browser Game"
excerpt: "How do you play fabCraft, the Warcraft II style browser game built around Microsoft Fabric and Power BI?"
metaDescription: "Learn how to play fabCraft, a free Warcraft II style browser RTS themed around Microsoft Fabric and Power BI. Economy, buildings, units, controls, quick start."
featuredImage: "./assets/featured.png"
---

## How do you play fabCraft, the Warcraft II style browser game built around Microsoft Fabric and Power BI?

**TL;DR.** Open [fabCraft](https://mikecarlo.github.io/fabCraft/) in your browser, pick Campaign, and start First Refresh as the Order of OneLake. Send your Data Engineers to mine Data from the crystals and harvest Reports from the Excel forest, build Workspaces so your Capacity Units keep up with your army, and follow the objectives on the right of the screen. There is nothing to install, and it runs on desktop and mobile.

I built fabCraft as a fun side project: a Warcraft II style real-time strategy game set in a world woven from data. You mine Data, harvest Excel reports from the forest, raise a Tenant, lay Pipelines, and try to keep the Shadow Silo from hardcoding all of it. If you have ever watched a capacity get throttled or chased down a spreadsheet that lives in someone's inbox, a lot of the jokes will land.

This tutorial walks through the two factions, the economy, the buildings, the units, the two game modes, and the controls. At the end there is a quick start for your first five minutes.

![fabCraft title screen with the game logo and the Campaign, Skirmish, Codex, How to play and Settings menu](./assets/01-title-screen.png)

*The fabCraft title screen. Campaign is the place to start, and the menu note says the first mission teaches you to play.*

## What is fabCraft?

fabCraft is a real-time strategy game that runs entirely in the browser. It is a static site with no backend, no accounts and no downloads. Your saves and settings stay in your own browser.

It works on desktop with mouse and keyboard, and on phones and tablets with touch. On mobile, landscape is the easier way to play.

The main menu has five options: Campaign, Skirmish, Codex, How to play and Settings. The Codex shows every character and building with its animations, and what each one stands for. It is a handy reference once you start meeting units you don't recognize.

You win a match by destroying every enemy building, or by reaching F512 and holding an Executive Dashboard for five minutes.

One note before you start: fabCraft is a fan parody. It is not affiliated with or endorsed by Microsoft or Blizzard Entertainment, and nothing in it connects to a real Fabric tenant.

## The two factions: Order of OneLake vs Shadow Silo

There are two sides, and each one plays differently.

| Role | Order of OneLake | Shadow Silo |
|---|---|---|
| Plays like | Armour, healing, precision | Speed, theft, raised dead |
| Worker | Data Engineer | Intern Thrall |
| Fighting | SQL Knight, Dataflow Cavalier | Macro Grunt, Cron Wolfrider |
| Ranged | KQL Ranger, Direct Lake Ballista | Phisher, Bulk Export Catapult |
| Defence | Purview Sentinel | Legacy Ogre |
| Magic | Spark Mage, DAX Cleric | Null Necromancer, Hotfix Shaman |
| Flying | Copilot Griffin | Ransomwyrm |
| Heroes | Sir Selectus, Sparkana, Governa | Macrothar, Nullith, The Throttler |

The campaign screen sums up the two sides nicely. The Order of OneLake stands for "one lake, one copy, one truth." The Shadow Silo treats governance as a suggestion.

![Campaign screen with Order of OneLake missions 1 to 4 on the left and Shadow Silo missions 1 to 4 on the right](./assets/02-campaign-select.png)

*The Campaign screen. Each side has four missions, and later missions stay locked until you win the one before.*

Some maps also have neutral creeps: the Bug, the Duplicate Slime and the Legacy Golem.

## Resources and economy

There are three resources to manage.

- **Data** is mined from crystal mines by your workers.
- **Reports** are harvested from the Excel forest by your workers.
- **Insight** pays for tiers and upgrades. You earn it by holding Insight Shrines or winning fights. The Semantic Model and Hardcode Forge also slowly generate Insight.

Workers (Data Engineers for the Order, Intern Thralls for the Shadow Silo) carry up to 10 goods per trip and drop them off at the Tenant.

![Starting base in Mission 1, First Refresh, with the Tenant, Data Engineers mining the crystal mine, the Excel forest, the resource bar and the mission objectives](./assets/03-early-base-economy.png)

*The start of First Refresh. Data Engineers are mining the crystal mine on the left and carrying Data back to the Tenant. The objectives panel on the right tells you what to do next.*

**Lakehouse and Pipelines.** When a mine or forest is far from your Tenant, build a Lakehouse next to it and connect the Lakehouse to the Tenant with Pipelines (Export Chutes for the Shadow Silo). Goods that travel by pipe arrive refined, with a bonus. The catch is that enemies can cut your Pipelines.

**Capacity Units.** Supply in fabCraft is Capacity Units (CU). The Tenant carries 12 CU, and each Workspace (Cubicle Pit for the Shadow Silo) adds 8 CU. Every unit uses capacity. If you go over your capacity, everything is throttled. Yes, it works about how you would expect.

**Tiers.** Your Tenant scales from F8 to F64 to F512. Each tier opens up higher tier units and buildings. The Center of Excellence calls one hero at F8, a second at F64 and a third at F512.

## Buildings and upgrades

In the table below, the Order of OneLake name comes first and the Shadow Silo name comes second.

| Building | What it does |
|---|---|
| Tenant / Rogue Tenant | Main base. Trains workers, receives every resource, carries 12 CU, and researches the F64 and F512 tiers. |
| Workspace / Cubicle Pit | Houses your people. Adds 8 Capacity Units. |
| Lakehouse / Data Swamp | Drop-off beside remote mines and forests. Connect it to the Tenant with Pipelines. |
| Pipeline / Export Chute | Carries goods from a Lakehouse to the Tenant. Click and drag to lay a line. Units can walk over it, and enemies can cut it. |
| Warehouse / Spreadmart | Trains SQL Knights and, at F64, Purview Sentinels (Macro Grunts and Legacy Ogres). |
| Eventhouse / Phish Market | Trains KQL Rangers (Phishers). |
| Center of Excellence / Throne of Exceptions | Calls and revives heroes. One per player. |
| Purview Tower / Malware Spire | Defensive tower that shoots enemies in range. Upgradable. |
| RLS Wall / Silo Wall | Nobody walks through it. Click and drag to place a line. Upgradable. |
| Tenant Gate / Silo Gate | A portcullis your people can pass and enemies cannot. Place it on open ground or on one of your walls. Upgradable. |
| Arrow Wall | A wall with archers on top. Blocks every walker and shoots enemies in range. Click and drag to place a line. Upgradable. |
| Semantic Model / Hardcode Forge | Sells the 8 stacking, uncapped upgrade tracks. Slowly generates Insight. Needs a Warehouse and an Eventhouse. |
| Data Factory / Macro Mill (F64) | Trains Dataflow Cavaliers and builds Direct Lake Ballistae (Cron Wolfriders and Bulk Export Catapults). |
| Notebook Sanctum / Null Crypt (F64) | Trains Spark Mages and DAX Clerics (Null Necromancers and Hotfix Shamans). |
| Copilot Aerie / Ransom Roost (F512) | Hatches Copilot Griffins (Ransomwyrms). |
| Executive Dashboard / Dark Dashboard (F512) | A wonder. Keep it standing until the refresh completes to win. Needs a Semantic Model. One per player. |

![Close-up crop of a building under construction inside a wooden scaffold frame](./assets/04-base-building-construction.png)

*A building under construction, wrapped in its wooden scaffold.*

**Walls, gates and arrow walls.** Walls and arrow walls block every walker. A gate lets your team pass and stops enemies. One friendly detail: your units can walk through your own houses, towers and other buildings, so they don't get trapped between a building and the trees. Walls and arrow walls still block everyone, and enemy buildings still block.

![Mission 1 base with the Tenant beside a stone wall line topped with arrow wall towers, the build menu open on the right](./assets/05-walls-gates-arrow-walls.png)

*A stone wall line topped with arrow wall towers next to the Tenant, with the build menu open and a Data Engineer selected.*

**Structure upgrades.** Select a Purview Tower, Malware Spire, wall, gate or arrow wall and use Upgrade. There is no level cap. Each level costs about 1.48 times the previous one, raises health and armour, and makes tower and arrow wall shots hit harder and farther. From level 6 the upgrade also costs Insight. The selection card shows the level, and upgraded structures wear gold marks.

Purview Towers and Malware Spires also change shape as they rise: a collar and battlements, then a taller crown and banners, then a crystal spire, then a gilded crown.

![Four Purview Towers side by side, each more upgraded than the last, from a plain stone tower to a taller gilded tower with a glowing crystal](./assets/06-purview-tower-upgrades.png)

*Four Purview Towers at rising upgrade levels (1, 2, 3 and 5). The levels aren't printed on the image, but you can see each tower change shape as it climbs.*

**Semantic Model upgrades.** The Semantic Model sells 8 upgrade tracks. Each track can be bought again without a level cap, and every level costs more than the last (about 1.48 times per level).

1. Query Folding / Hardcoded Edges: melee units and heroes deal +12% damage.
2. Hot Cache / Scraped Lists: ranged, siege, magic and flying units deal +12% damage.
3. Data Masking / Plausible Deniability: all units gain +1.5 armour.
4. Row Integrity / Dirty Persistence: units gain +8% maximum health.
5. Direct Lake / Shortcut Hop: units move 6% faster, up to 90% faster.
6. Real Time Refresh / Busy Wait: units attack 8% faster (cooldown stays at least 0.25 s).
7. Parallel Load / Scraping Crews: workers mine and harvest 8% faster.
8. Certified Capacity / Hardened Silo: buildings gain +6% health and +0.5 armour.

![Semantic Model building selected, with its upgrade icons in the command card at the bottom right](./assets/07-semantic-model-upgrades.png)

*The Semantic Model selected. Its card says it forges weapons, armour, health, speed, harvest and building upgrades, and that each track can rise without a level cap.*

## Units and heroes

Each side has a worker, melee fighters, ranged and siege units, a defence unit, magic casters and a flying unit. The faction table above lists them all.

Heroes are worth building around. They level up to 8, learn four abilities each, and grow in Might, Magic or Defense. You call and revive them at the Center of Excellence (Throne of Exceptions for the Shadow Silo).

## Campaign and Skirmish modes

**Campaign** has eight missions, four per side. Each mission opens when you win the one before it.

Order of OneLake:

1. **First Refresh**: Raise a tenant, lay a Pipeline, meet the neighbours.
2. **The Broken Pipeline**: Reconnect two Lakehouses while the raiders keep coming.
3. **Tenant Takeover**: No base, no budget. There is a dormant tenant in the woods.
4. **Go-Live Day**: Reach F512, build the Executive Dashboard, and keep it alive for five minutes.

Shadow Silo:

1. **Shadow IT Rises**: Burn two outposts, steal the budget, found a tenant nobody approved.
2. **Exfiltration**: Cut Pipelines, steal what spills, and be gone before the audit in 20 minutes.
3. **Throttle Everything**: Claim all three Insight Shrines and hold them for a total of 4 minutes.
4. **The Great Silo**: Destroy the Order's Executive Dashboard before it goes live in twenty minutes.

Campaign enemies train from their own buildings. Destroy a production building and it can no longer train its units. Raze the enemy base and no new enemy waves appear.

**Skirmish** is played on four maps, with several difficulty levels and enemy plans:

- **OneLake Shores** (72x72): a small map where the central fords decide the game early.
- **The Excel Woods** (80x80): an autumn forest with few paths and plenty of reports.
- **Medallion Pass** (88x88): a frosty pass where the rich centre mine is worth a Lakehouse and a fight.
- **Star Schema Crossing** (96x96): a wide map with many expansions and long, tempting Pipelines.

## Desktop controls

| Input | Action |
|---|---|
| Left click, drag, double click | Select, select a group (box select), select all of a kind |
| Right click | Move, attack, harvest, repair, set rally point |
| Shift | Queue orders, add to the selection, keep building |
| A, S, H, P | Attack-move, stop, hold, patrol |
| B | Build menu, with workers selected. Click the ground to place at once |
| Ctrl+1 to 0, then the number | Set and recall a control group |
| F1 to F3, F4 | Heroes, next idle worker |
| Space, Backspace | Last alarm, home |
| Shift + skill key | Learn that skill |
| Mouse wheel, middle drag | Zoom and pan |

The mouse wheel can zoom far enough out to show about five times more of the map in each direction.

## Mobile controls

![Mobile portrait view of fabCraft with the Add, Box, Queue, Army and Cancel buttons on the right, the minimap at bottom left, and the Semantic Model selected](./assets/08-mobile-controls.png)

*fabCraft on a phone in portrait. The Add, Box, Queue, Army and Cancel buttons sit on the right, and the command card runs along the bottom.*

| Touch | Action |
|---|---|
| Tap a unit or building | Select it |
| Double tap a unit | Select every unit of that kind on screen |
| Tap the map with troops selected | Move, attack, harvest, repair, or set a rally point |
| Drag | Pan the map |
| Hold, then drag | Draw a selection box |
| Pinch | Zoom the map in and out. Two fingers also pan |
| Add, Box, Queue | On the right side: add to the selection, box select, queue orders or keep building |
| Army, Cancel | Select the army, or every worker if none are trained, or drop the current order |
| Command card | Tap a command, then tap the map. Tap Build, then tap the ground, then confirm Build or Cancel in the build confirm dialog |
| Hold a button | Show that button's name, cost and help. Release without activating it |

Mobile action buttons are 20% larger, which helps on a small screen. Turn the phone sideways for landscape if the portrait view feels cramped.

## Quick start: your first 5 minutes

1. **Open the game.** Go to [https://mikecarlo.github.io/fabCraft/](https://mikecarlo.github.io/fabCraft/) and choose Campaign, then First Refresh as the Order of OneLake.
2. **Read the objectives.** The panel on the right of the screen lists your orders. In First Refresh, that starts with mining Data and harvesting Reports.
3. **Put your workers to work.** Select your Data Engineers and send them to the crystal mine. Send a couple more to the Excel forest for Reports. They carry up to 10 goods per trip back to the Tenant.
4. **Keep training workers.** More workers means more Data and Reports coming in.
5. **Watch your Capacity Units.** The Tenant carries 12 CU. When you get close, build a Workspace to add 8 more so you don't get throttled.
6. **Build a Warehouse** and start training SQL Knights so you can defend the Tenant.
7. **Lay a Pipeline** when you expand to a far mine or forest. Build a Lakehouse beside it and connect it back to the Tenant.
8. **Keep following the objectives** until the mission is done. Then try the next mission, or jump into a Skirmish.

## Play fabCraft

fabCraft is free to play in your browser: [https://mikecarlo.github.io/fabCraft/](https://mikecarlo.github.io/fabCraft/)

Which side are you picking first, the Order of OneLake or the Shadow Silo?

## FAQ

### Is fabCraft free to play?

Yes. fabCraft is a static site with no backend, no accounts and no downloads. Open the link in your browser and play.

### Does fabCraft work on a phone?

Yes. It works on phones and tablets with touch. Landscape is the easier way to play on mobile.

### Where are my fabCraft saves stored?

Saves and settings stay in your browser.

### How do you win a game of fabCraft?

Destroy every enemy building, or reach F512 and hold an Executive Dashboard for five minutes.

### What happens if I run out of Capacity Units in fabCraft?

If you exceed your capacity, everything is throttled. Build more Workspaces to add 8 Capacity Units each.

### Is fabCraft made by Microsoft?

No. fabCraft is a fan parody. It is not affiliated with or endorsed by Microsoft or Blizzard Entertainment, and nothing in it connects to a real Fabric tenant.
