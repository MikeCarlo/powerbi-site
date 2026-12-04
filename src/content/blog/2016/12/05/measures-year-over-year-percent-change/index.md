---
title: "Measures – Year Over Year Percent Change"
excerpt: "How do I calculate year-over-year percent change with DAX measures?"
date: "2016-12-05"
authors:
  - "Mike Carlo"
categories:
  - "Building Reports"
tags:
  - "power-bi"
featuredImage: "./assets/featured.png"
---

## How do I calculate year-over-year percent change with DAX measures?

**TL;DR.** Load monthly data with Year and Month columns, then create LastYear and ThisYear measures with CALCULATE and a date reference. YoY Percent Change is DIVIDE([ThisYear], [LastYear], 0)-1, formatted as a percent on the Modeling ribbon.

### What question does this measure answer?

How this month (or period) compares to the same period last year, for example November visitors this year vs last year.

### Which measures do I create?

Date Reference, LastYear, ThisYear, then YoY Percent Change. LastYear and ThisYear use VAR CurrentDate and CALCULATE with a year filter.

### How is YoY percent change written?

`YoY Percent Change = DIVIDE([ThisYear], [LastYear], 0)-1`, then set the measure format to percent on the Modeling ribbon.

### Is this the same as month-to-month percent change?

No. This post is the year-over-year variation of the earlier month-to-month tutorial. Same idea, different period.

### Do I need a separate date table for this?

Not in this tutorial. The sample adds Year and Month columns on the Data table and uses a Date Reference measure, which is `DATE(2016,12,31)` in the example. A dedicated date table is a later pattern; see Creating a DAX Calendar. The post also notes that if you switch the reference to NOW(), a refresh will pick up the current year.

Related: [Using Variables within DAX](https://powerbi.tips/2017/05/05/using-variables-within-dax/), [Creating A DAX Calendar](https://powerbi.tips/2017/11/01/creating-a-dax-calendar/), and [Measures – Month to Month Percent Change](https://powerbi.tips/2016/07/14/measures-month-to-month-percent-change/).

This tutorial is a variation on the [month to month percent change tutorial](http://powerbi.tips/2016/07/measures-month-to-month-percent-change/).  This specific exploration in year over year performance was born out of reviewing my google analytics information.  The specific analysis question I am trying to answer is, how did this current month of website visitors compare to the same month last year.  For example I want to compare the number of visitors for November 2016 to November 2015.  Did I have more users this year in this month or last year?  What was my percent changed between the two months?

Here is a sample of the analysis:

let’s begin with loading our data and data transformations.  Open up PowerBI Desktop, Click the **Get Data** button on the **Home** ribbon and select **Blank** **Query****.**  Click **Connect** to open the Query Editor.  Click **Advanced** **Editor** on the **View** ribbon.  While in the Advanced Editor paste the following code into the editor window, click **Done** to complete the data load.

_Note: If you need some more help loading the data follow this tutorial about [loading data using the Advanced Query Editor](http://powerbi.tips/2016/05/query-editor-editing-m-code/).  This tutorial teaches you how to copy and paste M code into the Advanced Editor._

```powerquery
let
 Source = Table.FromRows(Json.Document(Binary.Decompress(Binary.FromText("VdDBDcQwCETRXnyOFMAYcC1W+m9jV8BhfH1ygJ9zBr/8CvEaz+DYNL7nDAFjnWkTTNsUbIqnLfyWa56BOXOagy2xtMB5Vjs2mPFOYwIkikIsWd6IKb7qxH5o+bBNwIwIk622OCanTd2YXPNUMNnqFwomp0XvDTAPw+Q2uZL7QL+SC1Wv5Dpx/lO+Hw==", BinaryEncoding.Base64), Compression.Deflate)), let _t = ((type text) meta [Serialized.Text = true]) in type table [#"Start of Month" = _t, Sales = _t]),
 #"Changed Type" = Table.TransformColumnTypes(Source,{{"Start of Month", type date}, {"Sales", Int64.Type}}),
 #"Inserted Month" = Table.AddColumn(#"Changed Type", "Month", each Date.Month([Start of Month]), type number),
 #"Inserted Year" = Table.AddColumn(#"Inserted Month", "Year", each Date.Year([Start of Month]), type number)
in
 #"Inserted Year"
```

While still in the Query Editor rename the query to **Data**.  Then click **Close & Apply** to complete the data load into the data model.

[![Load Monthly Data](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/12/Load-Monthly-Data.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/12/Load-Monthly-Data.png)

Load Monthly Data

Next, make four measures.  On the **Home** ribbon click the **New Measure** button.  Enter the following to establish a reference date to the subsequent equations:

Date Reference = DATE(2016,12,31)

Enter in the following equation to calculate the last year monthly sales amount.

LastYear = 
  VAR 
    CurrentDate = \[Date Reference\]
  RETURN
    CALCULATE( 
     SUM(Data\[Sales\]), 
     Data\[Year\] = YEAR(CurrentDate)-1
    )

_Note: Using the NOW() function calls the current time when the query was last run.  Thus, if you refresh your data next month the NOW() function wrapped in a YEAR() will return the current year from the date-time observed by PowerBI._

Following the same process enter the following additional measures.  The **ThisYear** measure calculates the sales for the current month.

ThisYear = 
  VAR 
   CurrentDate = \[Date Reference\] 
  RETURN
   CALCULATE(SUM(Data\[Sales\]),Data\[Year\] = YEAR(CurrentDate))

Finally, add the calculation for the Year to Year comparison.

YoY Percent Change = DIVIDE(\[ThisYear\], \[LastYear\], 0)-1

Since the YoY Percent Change is a real percentage we need to change the formatting to a percent.  Click on the **YoY Percent Change** measure then on the **Modeling** ribbon click the **%** symbol in the formatting section of the ribbon.

[![Change Measure Format](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/12/Change-Measure-Format.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/12/Change-Measure-Format.png)

Change Measure Format

Next, add a **Stacked Column Chart** with the following columns selected.

[![Add Stacked Column Chart](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/12/Add-Stacked-Column-Chart.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/12/Add-Stacked-Column-Chart.png)

Add Stacked Column Chart

OK, we have a chart, but it is kinda awkward looking right now.  The x-axis is the month number but we don’t have a month 0.  That simply does not make sense.  Let’s change some of the chart properties.  While having the Stacked Column Chart selected click on the **Paint Roller** in the Visualizations pane.  First, click on the **X-Axis** and change the Type to **Categorical**.

[![Change X-Axis](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/12/Change-X-Axis.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/12/Change-X-Axis.png)

Change X-Axis

Then click on the **Data Colors** and turn on **Diverging**.  Change the **Minimum** color to **Red** and the **Maximum** color to **Green.**  Set the **Center** to a value of 0.

[![Change Colors](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/12/Change-Colors.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/12/Change-Colors.png)

Change Colors

Click on the **Title** change it something meaningful, **Center** the text and increase the font size.

[![Change Title](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/12/Change-Title.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/12/Change-Title.png)

Change Title

Our bar chart looks much better.  However, the month numbers do not look quite right.  Visually the month indicators would be cleaner if we didn’t have any decimals.  Click on the **Month** field and then on the **Modeling** ribbon change the Data Type to **Whole Number**.  There will be a warning letting you know that you are changing the Data Type of the Whole number.  Click **OK** to proceed with the change.

[![Change Month to Whole Number](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/12/Change-Month-to-Whole-Number.png)](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/12/Change-Month-to-Whole-Number.png)

Change Month to Whole Number

Another successful percent change tutorial completed.  I hope you enjoyed this year over year month comparison example.  Make sure you share if you like what you see.
