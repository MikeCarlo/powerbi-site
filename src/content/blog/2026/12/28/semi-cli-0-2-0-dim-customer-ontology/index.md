---
title: "semi-cli 0.2.0: finding every copy of Dim Customer and deciding which one is right"
date: "2026-12-28"
authors:
  - "Mike Carlo"
categories:
  - "Power BI"
  - "Microsoft Fabric"
tags:
  - "semi-cli"
  - "Apache Ossie"
  - "Semantic model"
  - "Ontology"
  - "Power BI"
  - "Microsoft Fabric"
  - "AI agents"
excerpt: "What does semi-cli 0.2.0 add, and how do its ontology commands line up every copy of Dim Customer across platforms?"
metaDescription: "semi-cli 0.2.0 adds ontology commands that link, merge, and audit copies of the same table across platforms. A Dim Customer walkthrough."
featuredImage: "./assets/featured.png"
---

## What does semi-cli 0.2.0 add, and how do its ontology commands line up every copy of Dim Customer across platforms?

**TL;DR.** semi-cli 0.2.0 adds an admin-only `semi-cli ontology` command group. It puts each platform's copy of a model in its own folder, links copies that describe the same thing, records which platform is the source of truth for each property, merges them into one enterprise object, and writes an audit report of where the copies disagree.

On Explicit Measures 590, "Explaining Ossie," I used an example I come back to a lot: "a DimCustomer table, that DimCustomer table may live in Databricks, it may live in the lakehouse as a shortcut, it may live in a semantic model." Same customer, more than one copy, and each copy can carry a different name and a different description.

[semi-cli v0.2.0](https://github.com/MikeCarlo/semi-cli-community/tree/main/releases/0.2.0) is the first release that tries to line those copies up. semi-cli is the Semantic Interchange CLI, the tool I announced at the end of that episode. Here's what changed, a walkthrough on that same Dim Customer example, and where it's still early.

## Where semi-cli started

semi-cli is a command line tool built for agents. It runs the converters built around [Apache Ossie™ (incubating)](https://ossie.apache.org/) and turns vendor semantic models into Ossie YAML, and back again. On 590 I put it this way: "this CLI manages all the different converters for you and helps you move them around and shape them so that it's easy to use them on a command line interface."

Up to 0.1.6, that was one model at a time. Convert a PBIP, split it into one file per table, relationship, and metric with `extract`, and check it with `validate`.

## What I said was missing on 590

Later in 590 I said: "the YAML format for Ossie is, in my opinion, it is insufficient for an enterprise story right now the way it stands." And: "I want to take 3 or 4 or 5 semantic models and Ozzyfy all of them and put them all in the same place."

I also said: "I would argue everything we've been building this time, this point, Tommy, we've been building always mini models. We've never had the master model. We've never had the enterprise perspective of our organization."

Then there's governance. When someone downstream changes a definition, "We need to be able to compare what did they do against what is the standard."

0.2.0 is a first step at that. It puts each platform's copy in its own folder, links the copies that describe the same thing, records which platform you trust for which property, merges everything into one enterprise object, and reports where the copies disagree.

## What changed in 0.2.0

- **Per-platform source folders.** `to-ossie` writes each platform into `sources/<platform>/`. Later steps read those files and never rewrite them.
- **New import adapters.** `lakehouse` (Fabric lakehouse) and `unity-catalog`, plus a built-in `to-ossie ossie` passthrough for documents that are already Ossie YAML.
- **A new `semi-cli ontology` command group:** `init`, `add-concept`, `relate`, `map`, `link`, `consolidate`, `check`, `set-truth`, `sot`, `merge`, `audit`, and `validate`.
- **The upstream root key.** Ontology files use `concepts`, matching the current Apache Ossie ontology schema.

The help text calls this an "Admin-only ontology workflow." The docs assume whoever runs it has full access to every platform, and permissions are out of scope for this release.

## Walkthrough: Dim Customer across three platforms

This walkthrough uses 0.2.0 from [PyPI](https://pypi.org/project/semi-cli/) and the sample files from the end-to-end test: a Databricks `gold` model, a Fabric lakehouse `sales` model, and a Power BI `Sales` model, each with its own Dim Customer.

```bash
pipx install semi-cli
semi-cli --version   # semi-cli 0.2.0
```

### 1. Put each platform in its own folder

The samples are already Ossie YAML, so the passthrough copies them in:

```bash
semi-cli to-ossie ossie -i input/databricks/gold.ossie.yaml -o sources/databricks --extract
semi-cli to-ossie ossie -i input/lakehouse/sales.ossie.yaml -o sources/lakehouse --extract
semi-cli to-ossie ossie -i input/powerbi/Sales.ossie.yaml -o sources/powerbi --extract
```

With real models you convert instead of copy. For Power BI: `semi-cli load microsoft`, then `semi-cli to-ossie microsoft -i input/powerbi -o sources/powerbi --extract`. The `microsoft` converter needs the .NET 10 SDK for PBIP or TMDL input.

`to-ossie lakehouse` and `to-ossie unity-catalog` exit with code 2 until you register those converters from a local checkout with `semi-cli load <name> --local PATH`.

### 2. Start an ontology and link the copies

```bash
semi-cli ontology init --name EnterpriseOntology
semi-cli ontology link --sources sources
semi-cli ontology link --sources sources --apply
```

Run `link` without `--apply` first to see what it found. On the sample:

```text
CONCEPT       CONFIDENCE  PLATFORMS                    ITEMS
Dim Customer  high        databricks,lakehouse,powerbi databricks:dim_customer, lakehouse:dim_customer, powerbi:Dim Customer
```

`link` checks the strongest evidence first: physical source, normalized name, overlapping keys and fields, then relationships. With `--apply` it wrote the Dim Customer concept and one mapping file per model. Matches it isn't sure about go to `ontology/link-proposals.yaml` for review instead of being applied quietly. To author by hand, use `add-concept`, `relate`, and `map`.

### 3. Say which platform you trust for what

```bash
semi-cli ontology sot init
semi-cli ontology sot set --property "*.description" --source powerbi --fallback databricks
semi-cli ontology sot set --property "*.dataset.description" --source databricks --fallback powerbi
semi-cli ontology sot show
```

The rules live in `sot-rules.yaml`. Here Power BI wins on descriptions in general, and Databricks wins on the dataset description. `sot show` lists each property and its rule. Precedence runs from a `set-truth` override, to an exact property rule, to a per-concept rule, to an attribute default, to the global default.

### 4. Merge into one enterprise object

```bash
semi-cli ontology merge -i ontology/EnterpriseOntology.ontology.yaml --sot sot-rules.yaml
```

This writes `enterprise/Enterprise.ossie.yaml`. On the sample, the customer name field took "Full name of the retail customer." from Power BI and kept the synonyms "client" and "buyer" that only Power BI had. The dataset description came from Databricks. The file records where each value came from in a `nonportable_extensions` entry named `OSSIE_KNOWLEDGE_CATALOG`.

### 5. Read the audit report

```bash
semi-cli ontology audit -i enterprise/Enterprise.ossie.yaml --format md -o enterprise/audit-report.md
semi-cli ontology validate ontology enterprise sources
```

`audit` writes a Markdown table and a JSON file with every platform side by side:

```text
PROPERTY             DATABRICKS                 POWER BI                       MERGED                            SOT         STATUS
dataset.description  Customer dimension table.  Retail customer who buys ...   Customer dimension table.         databricks  resolved_by_sot
name.description     Customer dimension table.  Full name of the retail ...    Full name of the retail customer. powerbi     resolved_by_sot
name.datatype        String                     String                         String                            -           aligned
dataset.name         dim_customer               Dim Customer                   -                                 -           unresolved
```

The statuses are `aligned`, `resolved_by_sot`, `fallback_used`, `unresolved`, `sot_missing`, `drift`, and `unmapped`. `drift` appears when a source of truth value changes after a merge and you audit again. Every file passed `validate` on this run.

## How a Power BI or Fabric team could use it

You don't need more than one vendor for this to matter. A Fabric-only shop can still have the same customer table in a lakehouse and in several Power BI models, each describing it a little differently. On 590: "even if you are a single organization only using Fabric, this is incredibly powerful for you because now you need to start thinking about your company in what is my enterprise semantic model?"

A first pass could look like this:

1. Convert your Power BI models into `sources/powerbi/` and your Fabric lakehouse definitions into `sources/lakehouse/`.
2. Run `link` without `--apply` and review the proposals before accepting anything.
3. Write source of truth rules with your team: who owns descriptions, display names, data types.
4. Run `merge` and `audit`, and take the `unresolved` and `drift` rows to the model owners.

The files are YAML, split one item per file, so the whole thing can live in Git, and an agent can run the same commands and read the same report.

That ties back to agents. On 590 I said the Ossie format gives you "unlimited ability to add a ton of extra context into the columns, the measure, and then relationships, how to use them, where to use them, why to use them." In the sample, the synonyms came from the Power BI copy, and the merge kept them. Choosing which description wins is also choosing what an agent reads.

## Where it's still early

- **Sample data, not live platforms.** The end-to-end test for this release used the Dim Customer sample across Databricks, Fabric Lakehouse, and Power BI, and it was not tested against live Databricks, Fabric, or Power BI converters. This walkthrough uses that same sample through the passthrough.
- **Admin-only.** No permissions or RBAC yet.
- **Unresolved rows are normal.** On the sample, names and expressions came out `unresolved` because the copies spell them differently (`customer_name` vs `Customer Name`) and no rule covered them.
- **Converters aren't bundled.** Lakehouse and Unity Catalog need a local converter checkout for now.
- **Early overall.** As I said on 590: "It's a little bit early. We still have to shape it."

If you try it on your own models, I'd like to hear what breaks. Issues and Discussions are on the [semi-cli community repo](https://github.com/MikeCarlo/semi-cli-community), and the docs are at [semi-cli.tips](https://semi-cli.tips/).

When you line up the copies of one table across your platforms, which one do you trust for the descriptions?

Tommy and I dig into this every week on Explicit Measures. Subscribe on YouTube: https://www.youtube.com/@PowerBITips

---

*semi-cli is an independent, third-party project and is not affiliated with, endorsed by, or sponsored by the Apache Software Foundation or the Apache Ossie project. Apache®, Apache Ossie (incubating), and Ossie™ are either registered trademarks or trademarks of the Apache Software Foundation in the United States and/or other countries.*
