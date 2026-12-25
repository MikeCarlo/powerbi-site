---
title: "How to Import an Excel File into Power BI Desktop"
date: "2016-03-29"
authors:
  - "Mike Carlo"
categories:
  - "Building Reports"
tags:
  - "Power BI"
  - "Excel"
  - "Get Data"
  - "Tutorial"
excerpt: "Learn how to load data from Excel into Power BI Desktop with this simple step-by-step tutorial covering the Get Data function and basic visualizations."
metaDescription: "How to import an Excel file into Power BI Desktop: use Get Data, choose the Excel workbook, pick a sheet in the Navigator, load it, and build a first visual."
featuredImage: "./assets/featured.png"
---

We are going to kick this blog off with a simple example of how to load data from excel into Power BI Desktop.

> **Note:** I'm a firm believer of always understanding your data. If you are receiving data files or extracts from an automated system or from an individual, trust me it will make a difference. So, make sure you understand the source of the data and how the structure of your data may change over time. For example, you may have a column that has both text values and number values; or the data may add additional columns in the future. Thus, the data load into Power BI Desktop (PBID) will need to be flexible.

## How do I import an Excel file into Power BI?

**TL;DR.** In Power BI Desktop, select Get Data on the Home ribbon, choose Excel, and connect to the workbook. In the Navigator, select the sheet you want, select Load, and the sheet lands in the data model. Then drag columns from the Fields pane onto the canvas to build a table or chart.

### Where do I find the Excel connector in Power BI Desktop?

Select Get Data on the Home ribbon. A menu opens with the sources Power BI can connect to, and Excel is the first item in the list. Select Excel, then select Connect in the lower right corner. Microsoft Learn covers the same steps in [Excel workbook connector](https://learn.microsoft.com/power-query/connectors/excel): select Excel Workbook, browse to the workbook, and select Open.

### What does the Navigator show when I load an Excel file?

The Navigator shows what is inside the workbook. In this tutorial the workbook has two sheets, and only Sheet1 is needed. Select Sheet1 and select Load, and the data from Sheet1 loads into the Power BI Desktop data model. The loaded table and its columns then appear in the Fields pane on the far right.

### Where is my Excel data after it loads?

Look in the Fields pane on the far right of Power BI Desktop. Expand the table with the triangle next to the table icon to see its columns. In this tutorial the sample sheet has three columns, two with numbers and one with text.

### How do I build my first visual from the Excel data?

Drag column names from the Fields pane onto the report canvas. This tutorial uses the Category and Sales columns to make a table, then switches that table to a bar chart by selecting a different visual in the Visualizations pane.

### Does Power BI compress the Excel data it loads?

Yes. The tutorial notes that Power BI Desktop loads the data into memory and compresses it at roughly a 4 to 1 ratio, so a 100 MB file takes about 25 MB in the saved Power BI file. That helps keep the file manageable when you load several data files.
## Sample Data in Excel

Lets start off with some simple data in excel:

![Sample of Data in Excel](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/03/sample1.png)

We have three columns of data, two have numbers in it and one has text values.

## Loading the Data

For now we will close out of excel and jump over to Power BI Desktop. Once the program loads we will click the Home ribbon then select the Get Data button.

![Button for Get Data](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/03/getdata.png)

After pressing the button a new menu will pop up showing us all the sources where data can be ingested from. The very first item in the list is Excel. Click the Excel then click the Connect button in the lower right hand corner.

![Select Excel as Data Source](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/03/Excel.png)

After clicking Connect a new window will pop up asking for the location of the Excel file. Navigate to our sample data called Book1.xlsx. You can download the actual file I used here: [Book1](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/03/Book1.xlsx)

I saved my Book1.xlsx file on the desktop of my computer. Select Book1 and then Click Open.

![Open Excel File Dialog Box](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/03/open.png)

## Using the Navigator

Next we are presented with the Navigator screen that reveals what is inside the workbook. There are two sheets. For now we are only interested in the data on Sheet1. Select Sheet1 and then click Load. This will load our data from Sheet1 into the Power BI Desktop data model.

![Navigator Selection Screen](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/03/Sheet1.png)

Now our data has been added to the Power BI Desktop data model. The data and the various columns we loaded can be found in the tool bar at the far right of PBI called Fields.

![Location of Loaded Excel Data](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/03/Fields.png)

> **Tech Tip:** Power BI Desktop (PBI) opening the file and loading the relevant data into the memory of the computer. This has an approximate 4 to 1 compression ratio. In practical terms this means that a 100MB file will only consume 25MB of file size in PBI when it is saved. This is extremely useful as the data model can be quite large when loading multiple data files but the PBI file will compress down to a manageable size.

## Creating Your First Visual

![Make a Data from Column Sales and Category](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/03/table.png)

Finally, the Sheet1 data table can be expanded into its respective columns by clicking the triangle next to the table icon. Finally you can drag and drop the column names into the visualization page to begin making visualizations. For this demo I used the Category Column and the Sales column to make a table.

By selecting a different visualization in the visualizations bar you can change your data table into a Bar Chart.

![Data Transformed into a Bar Chart](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/03/barchart.png)

Well that is it for the first tutorial. Share your thoughts and comments below. Let me know if you have any suggestions on what you would like to see next.
