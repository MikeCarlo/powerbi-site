---
title: "How to Edit and Copy M Code in Power Query"
excerpt: "Learn how to copy and paste queries to and from the Query Editor using the Advanced Editor. Master the M language to share and model your Power BI data."
date: "2016-05-19"
authors: ["Mike Carlo"]
categories:
  - "Building Reports"
tags: ["Power Query", "M Language", "Query Editor", "Tutorial"]
metaDescription: "How to view the M code behind Power Query steps in the Advanced Editor, copy it, and paste it into a blank query to duplicate a query in Power BI."
featuredImage: "./assets/featured.png"
---

In this tutorial we'll learn how to copy and paste queries to and from the Query Editor. When your working in Power BI Desktop often you will need to share and model the data before it can be applied to the visual. In my experience you'll need to add a calculated column or break out a date such as 1/5/2016 into the Year 2016 or Month 01, components to properly display a visual.

## How do I view and copy M code in Power Query?

**TL;DR.** Every button you press in the Power Query editor adds an Applied Step, and each step writes M code. Open the Advanced Editor from the View ribbon to see that code, copy it, then paste it into the Advanced Editor of a new blank query to make an identical copy of the query.

### What is M code in Power Query?

M is the Power Query formula language. In this tutorial, every time you press a button on the query editor ribbon, Power Query generates an Applied Step, and each step writes a line of M code that transforms the data as it loads. The example query has seven steps, from Source to Changed Type1. See the [Power Query M formula language reference](https://learn.microsoft.com/powerquery-m/) on Microsoft Learn.

### How do I open the Advanced Editor in Power BI?

Open the Power Query editor, select the View ribbon, and select Advanced Editor. The window shows the M code behind the Applied Steps. Microsoft Learn says you can use [the advanced editor](https://learn.microsoft.com/power-query/power-query-ui#the-advanced-editor) to observe the code Power Query creates with each step or to write your own shaping code, and that it indicates whether your code is free of syntax errors.

### How do I copy a query's M code into a new query?

In the Advanced Editor, select all the code and copy it with Ctrl+C, then select Done. Create a new query from the Home ribbon with New Source, scroll to the bottom of the list, and select Blank Query. Open the Advanced Editor on the blank query, paste the code, and select Done. The new query loads with the same steps, so you now have two identical queries.

### Why does an applied step name have #" " around it in M code?

A step name that contains a space is wrapped in #" and ". For example, the step Filtered Rows appears in the Advanced Editor as #"Filtered Rows". If you rename the step to FilteredRows, with no space, the name needs no hashtag or quotation marks.

### Why would I copy and paste M code?

Copying M code is a quick way to duplicate a query and its transformation steps. The tutorial also notes that when you want to make a function, you do so in the Advanced Editor, where you can modify the code directly.

## Getting Started

We will start off with from a prior example where we build a shaded region map. The tutorial to create this Power BI Desktop file is located [here](/2016/04/20/from-wikipedia-to-colorful-map/).

If you want to cheat and download the final PBIX file you can download and open the zipped file here: [Regional Filled Map Example](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/05/Regional-Filled-Map-Example.zip)

This file was made in Power BI Desktop April 2016 version, 2.34.4372.322, download the latest version from Microsoft [Here](https://powerbi.microsoft.com/en-us/desktop/).

Open the zip file that you downloaded and extract the file inside labeled Regional Filled Map Example. Open the file. Once you've opened the file on page 1 you'll see a map of the United States that looks similar to the following.

![Opened File with Map](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/05/Opened-File-with-Map.png)

## Opening the Query Editor

Now we will enter the query editor. Click on the Edit Queries on the Home ribbon. You opened the Query Editor. In this window we shape and model the data so we can properly visualize it on the pages.

Couple of things to notice here. Every time you press a button on the ribbon, the query editor generates an Applied Step. Each step writes a line of M code which transforms the data as it is loaded into the computer's memory. In this case we have (7) seven steps starting at Source and ending with Changed Type1.

![Query Editor Revealing Applied Steps](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/05/Query-Editor-Revealing-Applied-Steps.png)

## Using the Advanced Editor

We want to expose the code that is being generated at every step behind the scenes. Click on the View ribbon and then click on the button called Advanced Editor.

![Query Editor – Advanced Editor](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/05/Query-Editor-Advanced-Editor.png)

Opening this window reveals the M language code that is generating each Applied Step we saw earlier.

> **Note:** Some of the steps we saw earlier such as Filtered Rows had a space in it. In the query editor any applied step had a space in the name gets the added `#""` around the applied step name. Thus, in the query editor Filter Rows would be `#"Filtered Rows"`. The hashtag and the quotations define the complete variable. If you changed the name of the applied step to FilteredRows, with no space, in the Advanced Editor you'd only see the step labeled as FilterRows, no hashtag or quotations needed.

## Copying and Pasting M Code

Now that the M language is revealed you can make modifications to the code. In cases where you want to make a function you would do so in the Advanced Editor. For our example today select all the code and copy it to the clipboard using the keyboard shortcut CTRL+C. Click Done to close the window.

Now lets copy that code into a brand new query. Click the Home ribbon, then click New Source, scroll all the way to the bottom of the list and select Blank Query. Click Connect to start a blank query.

![Get Data – Blank Query](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/05/Get-Data-Blank-Query.png)

A new Query will now open up. Click the View ribbon, then click Advanced Editor. A blank editor window will open.

![Blank Query](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/05/Blank-Query.png)

Paste the code we copied earlier into this window. Now the new Query1 should look like the following:

![Paste Code in to Advance Editor](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/05/Paste-Code-in-to-Advance-Editor.png)

Click Done and the new query will now load. It is that simple, now we have two identical queries.
