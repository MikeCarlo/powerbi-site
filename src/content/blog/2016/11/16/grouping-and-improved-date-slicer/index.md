---
title: "How to Use the Date Slicer and Grouping in Power BI Desktop"
excerpt: "In the October update of PowerBI Desktop we were given a number of really useful features, ranging from a new Date Slicer, Grid lines, Grouping, Binni..."
metaDescription: "How to use the date slicer and grouping in Power BI Desktop: add a slicer on a date field, use Between, Before, After and List modes, and group bars."
date: "2016-11-16"
authors:
  - "Mike Carlo"
categories:
  - "Building Reports"
tags:
  - "power-bi"
featuredImage: "./assets/featured.png"
---

## How do I use the date slicer and grouping in Power BI?

**TL;DR.** Add a Slicer visual and give it a date field, and Power BI Desktop shows the date slicer, with start and end dates, a time bar, and Between, Before, After and List modes. To group, hold CTRL, select several bars on a bar chart, right-click, and choose Group. Power BI adds a new group field to the legend, and you can rename the group with Edit Groups.

### What is the date slicer in Power BI?

It is a slicer for moving through data over time. The tutorial describes start and end date selectors on the left side, an adjustable time bar at the bottom for quick time adjustments, and a toggle on the right side for the date selection modes Between, Before, After, and List. The post says it will not solve every time-based problem, but it gives report users a quick way to navigate data over time.

### How do I add a date slicer to a report?

Add a Slicer visual from the Visualizations pane and populate it with the Date field. By default, the slicer recognizes that the field is a date and shows the date slicer automatically. Microsoft Learn explains date range slicers in [Create a numeric or date range slicer in Power BI](https://learn.microsoft.com/power-bi/create-reports/desktop-slicer-numeric-range).

### How do I group bars on a bar chart?

Hold CTRL and click the bars you want to group, then right-click one of them and select Group. In the tutorial, Items 1, 2, 3 and 4 are grouped, a new Product (Group) field appears in the Fields list, and that field is added to the legend of the bar chart. Microsoft Learn covers the same steps in [Use grouping and binning in Power BI Desktop](https://learn.microsoft.com/power-bi/create-reports/desktop-grouping-and-binning).

### How do I rename a group in Power BI?

Select the group field, shown as Product (groups) in the tutorial, and choose Edit Groups to open the grouping dialog box. Double-click the group name, type the new name, Special Items in this example, and select OK. The bar chart legend updates to the new name.

### Why is grouping useful on a bar chart?

It helps when a chart has too many bars. The post points out that when the largest bar dwarfs all the small bars, the chart barely tells you anything. Grouping lets you combine items so the story focuses on the important pieces.

In the October update of PowerBI Desktop we were given a number of really useful features, ranging from a new Date Slicer, Grid lines, Grouping, Binning, Top N Filters, and R-powered custom visuals.  For the full release on the October 2016 software release you can read more [here](https://powerbi.microsoft.com/en-us/blog/power-bi-desktop-october-feature-summary/).

For those of you who have followed my site you already know that I absolutely love the ability to create R-visuals within PowerBI.  If you want to learn more you can read the R script tutorials [here](https://powerbi.tips/tag/r/).

As I’ve been exploring this October release of Power BI Desktop two features have really stood out.  First, the ability to use the [Date Slicer](https://powerbi.microsoft.com/en-us/blog/power-bi-desktop-october-feature-summary/#dateSlicer) and second the new feature of [Grouping for Bar Charts](https://powerbi.microsoft.com/en-us/blog/power-bi-desktop-october-feature-summary/#grouping).  In my daily work flow I have struggled in the past with solutions which are now solved.

Welcome to my love & hate relationship with time bound data sets.  Inevitability at some point you will encounter a need to manipulate data over time.  Common business questions will come in the form of:  What was my percent change compared from this month compared to last month?  What is my sales performance for this year? Are we up or down compared to the same period last year?  While these questions are simple I have found that calculating measures and subsequently building visuals can get very complex in a hurry.  Enter the Date Slicer.  Let me be clear, the Date Slicer will not solve all your problems, it does present a very useful interface that will let report users quickly navigate through their time delineated data.

What is the Date Slicer?  I’m glad you asked. Behold….

[![Date Slicer](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Date-Slicer.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Date-Slicer.png)

Date Slicer

Here are a couple of key items to point out.  On the left side of the visual you are given the ability to select the starting date, and ending date.

[![Start and End Dates](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Start-and-End-Dates.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Start-and-End-Dates.png)

Start and End Dates

The bottom of the Date Slicer has an adjustable time bar that allows quick time adjustments.

[![Changed Timeline](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Changed-Timeline.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Changed-Timeline.png)

Changed Timeline

On the right side of the visual you can toggle between different date selection modes, Between, Before, After, and List.

[![Time Parameter Selector](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Time-Parameter-Selector.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Time-Parameter-Selector.png)

Time Parameter Selector

Ok, enough about the Date Slicer, how about the Groupings feature.  Lets say you start off with a bar chart that looks similar to the following:

[![Sample Bar Chart](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Sample-Bar-Chart.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Sample-Bar-Chart.png)

Sample Bar Chart

Well, maybe you’re only interested in Items 9, 10, and 5.  Grouping now allows the selection of multiple bars and by right clicking you can Group, Include, or Exclude.

[![Right Click on Selected Data Bars](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Right-Click-on-Selected-Data-Bars.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Right-Click-on-Selected-Data-Bars.png)

Right Click on Selected Data Bars

Clicking group creates a new column in the Fields area that groups the items together and adds them to the chart legend.

[![Grouped Items in Bar Chart](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Grouped-Items-in-Bar-Chart.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Grouped-Items-in-Bar-Chart.png)

Grouped Items in Bar Chart

Let me tell you this is helpful, especially when your bar chart looks like this:

[![Ugly Bar Chart](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Ugly-Bar-Chart.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Ugly-Bar-Chart.png)

Ugly Bar Chart

Be honest, you have published a report or two when there were just way to many bars.  The different between the largest bar and all the small bars barely tells you any information.  This is why grouping is helpful.  When you receive data and you need to focus your story to the important pieces then grouping is your friend.

Enough babbling, let’s get to the tutorial.

Open up PowerBI Desktop, Click the **Get Data** button on the **Home** ribbon and select **Blank** **Query****.**  Click **Connect** to open the Query Editor.  Click **Advanced** **Editor** on the **View** ribbon.  While in the Advanced Editor paste the following code into the editor window, click **Done** to complete the data load.

_Note: If you need some more help loading the data follow this tutorial about [loading data using the Advanced Query Editor](https://powerbi.tips/2016/05/query-editor-editing-m-code/).  This tutorial teaches you how to copy and paste M code into the Advanced Editor._

```powerquery
let
 Source = Excel.Workbook(Web.Contents("https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Sales-Data-Two-Years.xlsx"), null, true),
 Sales_Table = Source{[Item="Sales",Kind="Table"]}[Data],
 #"Changed Type" = Table.TransformColumnTypes(Sales_Table,{{"Date", type date}, {"Product", type text}, {"Sales", Int64.Type}})
in
 #"Changed Type"
```

Rename the Query to **Sales Data**.  Once you’ve completed the data load your data should look like the following.

[![Load Sales Data](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Load-Sales-Data.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Load-Sales-Data.png)

Load Sales Data

On the **Home** ribbon click **Close & Apply** to complete the data load.

[![Close and Apply](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/10/Close-And-Apply.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/10/Close-And-Apply.png)

Close and Apply

Great, we are ready to start adding visuals now.  Add a **Slicer** visual from the Visualizations window and populate the visual with the **Date** field.  By default, the slicer will auto recognize that the field being added is a date and will automatically show the Date Slicer.

[![Add Date Slicer](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Add-Date-Slicer.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Add-Date-Slicer.png)

Add Date Slicer

Next, add a bar chart visualization.  The **Date** field will be the **Axis**, and the **Sales** will be the **Value.**

[![Add Bar Chart](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Add-Bar-Chart.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Add-Bar-Chart.png)

Add Bar Chart

Again by default the Date filed will be entered as a Hierarchy field.  Click the **Drill Down** button until you see a monthly view of the date.  This should require two clicks, the first drills down to quarters, then second click drills down to month level.  After doing this your visual should look like the following:

[![Drill Down to Month](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Drill-Down-to-Month.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Drill-Down-to-Month.png)

Drill Down to Month

Add a second bar chart with following fields selected.

[![Second Bar Chart](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Second-Bar-Chart.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Second-Bar-Chart.png)

Second Bar Chart

Sort the Sales by Product bar chart in descending sale order by clicking the **Ellipsis** and when the drown down menu appears selecting **Sort by Sales**.

[![Descending Sort by Sales](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Descending-Sort-by-Sales.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Descending-Sort-by-Sales.png)

Descending Sort by Sales

Now that we have built a couple visuals and a Date Slicer, take some time to explore how the Date Slicer interacts with the bar charts.  In the example below I modified the starting date to 6/1/205 and the ending date to be 9/30/2015.

[![Modify Date Slicer Properties](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Modify-Date-Slicer-Properties.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Modify-Date-Slicer-Properties.png)

Modify Date Slicer Properties

To utilize the grouping feature we will group Items 1,2,3 and 4 together.  While holding the control button click Items **1,2,3 and 4** on the **Sales by Product** bar chart.

[![Ctrl Click Items](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Cntrl-Click-Items.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Cntrl-Click-Items.png)

Ctrl Click Items

Right click **Item 3** an menu will appear, select **Group**.  Notice once you do this a new Product (Group) field appears in the field menu and the **Product (Group)** is automatically added to the legend of the bar chart visual.

[![Grouping in Bar Chart](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Grouping-in-Bar-Chart.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Grouping-in-Bar-Chart.png)

Grouping in Bar Chart

To edit the grouping you can click on the Field labeled **Product (groups)** and select **Edit Groups**.  Doing this reveals the grouping dialog box.

[![Grouping Dialog Box](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Grouping-Dialog-Box.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Grouping-Dialog-Box.png)

Grouping Dialog Box

You can rename the created group by double clicking the name **Item 1 & Item 2 & Item 3 & Item 4.**  

[![Rename Grouping](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Rename-Grouping.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Rename-Grouping.png)

Rename Grouping

Change the name of the grouping to be titled **Special Items**.  Click **OK** to close the Groups dialog box. Notice how the bar chart updates the legend values to renamed grouping.

[![Rename Group](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Rename-Group.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/11/Rename-Group.png)

Rename Group

Well, that wraps up this tutorial.  I hope you enjoyed it.  Below is a live demo of what we built today.

Make sure you share the content if you liked this tutorial.
