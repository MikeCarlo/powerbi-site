---
title: "How to Manually Enter Data in Power BI Desktop"
date: "2016-04-13"
authors:
  - "Mike Carlo"
categories:
  - "Building Reports"
tags:
  - "Power BI"
  - "Enter Data"
  - "Tutorial"
excerpt: "Learn how to manually enter data directly into Power BI Desktop to create small tables for your visualizations without needing external files."
featuredImage: "./assets/featured.png"
metaDescription: "How to use Enter Data in Power BI Desktop to type a small table by hand, load it into the model, and build visuals, plus why numbers get summed by default."
---

There are often times when you need a small data set in order to make a visual behave exactly how you want it to. This may mean you need a small table to represent a range of numbers or text values.

## How do I manually enter data in Power BI?

**TL;DR.** Select Enter Data on the Home ribbon in Power BI Desktop, type your rows into the Create Table window, rename the columns and table, and select Load. Use it when you need a small table of numbers or text values to make a visual behave the way you want.

### How do I use Enter Data in Power BI Desktop?

Select Enter Data on the Home ribbon to open the Create Table window. Click the first cell and type, press Enter to move to the next row, double-click a column name to rename it, select the * symbol to add a column, and set the table name in the Name box at the bottom left. Microsoft Learn also notes that you can copy part of a workbook or web page and paste it in. See [Enter data directly into Power BI Desktop](https://learn.microsoft.com/power-bi/connect-data/desktop-enter-data-directly-into-desktop).

### Should I select Load or Edit after entering data?

Load brings the table into the model as it is. Edit opens the Power Query editor, which is useful for changing the data types of each column or adding calculated columns. This tutorial selects Load.

### Why does my entered data show fewer rows in a table visual?

Number columns are summarized. In this tutorial six rows were entered, but the table visual shows five, because Sales is a number column with a default summarization of Sum, so the two Brazil rows of 500 and 100 appear as one Brazil row of 600. To check it, select the column and look at Default Summarization on the Modeling ribbon.

### How do visuals filter each other with manually entered data?

Selecting a data point in one visual filters the other visuals on the page. In the tutorial, selecting Brazil in the doughnut chart filters the table to only the Brazil rows. Holding Ctrl lets you select multiple items inside one visual, and clicking another visual clears the selection.

### Can I edit an Enter Data table in the Power BI service?

No. Microsoft Learn says that to update, add, or delete data in a table created with Enter Data, the changes must be made in Power BI Desktop and published, and cannot be made directly from the Power BI service.

## Resources for this Tutorial

- Power BI Desktop (I'm using the March 2016 version, 2.33.4337.281) download the latest version from Microsoft [Here](https://powerbi.microsoft.com/en-us/desktop/)

## Using Enter Data

To enter your own data Click the Enter Data button on the Home ribbon.

![Enter Data Button](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/04/Enter-Data.png)

Next you are prompted with the Create Table window. In this window you are given the layout of an unfilled table. To begin entering data you can click in the first cell in Column one and start entering data. By pressing enter a new cell will populate below. You can Rename the column by double clicking the column name. To add a second column you Click on the * symbol next to your existing column. Finally to edit the table name you can type in the desired table name in the Name input box in the bottom left hand portion of the window.

![Create Table Window](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/04/Create-Table-1.png)

Finally, you can either choose to Load the data as is or Edit the data to make additional changes (this can be useful to edit the data types of each column or to populate equations in subsequent columns). For the sake of this tutorial we will simply load the data. Click Load to load the data into the data model.

## Building Visuals

Now drag over the columns into the page view to begin generating visuals. By default PowerBI makes a table of data to show you the values you just entered.

![Visual of Sales Table](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/04/Sales-Table.png)

Select the table visual (you know it is highlighted when it has the trim border as shown above) and Click the Doughnut Visual. This transforms the data into a doughnut, and who doesn't like a nice data doughnut? Click anywhere in the page to de-select the new doughnut visual. Add a second table by dragging over the Region and Sales columns. We can now see the pretty graphic and the numbers supporting that visual.

![Visuals Made with our Custom Data](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/04/Visuals.png)

## Understanding Data Aggregation

I bet you didn't notice that something changed here. Look closely at the data we see now vs. what we entered earlier. Go ahead, scroll up, I'll wait… Did you catch it?

We now have 5 rows of data but we entered 6 before. That is because the Sales column is a number column and can be aggregated. Look in the fields column and you see there is a little sum symbol in front of the Sales column. This means that this column has a default summarization associated.

To see what is the default summarization highlight Sales by clicking on the column name in the grey area. Then Click the ribbon titled Modeling, and there it is in the properties section the Default Summarization is Sum. Every time you use the Sales column it will be summarized in the tables and visuals views. Our visual table shows Brazil with a total sales of 600, because we had two Regions labeled as Brazil 500 and 100.

## Interactive Filtering

Now you can click on any of the data points in the doughnut. Notice the table automatically filters down to only show the areas you selected.

![Data Filtered to only Brazil](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2016/04/Brazil.png)

> **Pro Tip:** You can select multiple selections by holding down CTRL and selecting multiple items in the visual. You can only do this inside of one visual. As soon as you click another visual all filtering will disappear.

Again, I hope you enjoyed this quick tutorial. If you liked it make sure you share it below.
