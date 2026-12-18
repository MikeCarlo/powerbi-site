---
title: "A Better Way to Build Power BI Mobile Reports"
excerpt: Where does the Power BI Mobile app fit within your report building plan?
  This topic is widely un-discussed within the Power BI community. Many blogs a...
date: '2021-09-23'
authors:
- Mike Carlo
categories:
  - "Sharing And Administration"
tags:
- power-bi
metaDescription: "Why Mike Carlo builds Power BI mobile reports as custom-size pages 600 to 800 pixels wide with Fit to width, and how to stop tables trapping scrolls."
featuredImage: ./assets/featured.png
---

Where does the Power BI Mobile app fit within your report building plan? This topic is widely un-discussed within the Power BI community. Many blogs and tutorials focus mainly on developing Power BI reports for a desktop screen.  More specifically, a report design that fits a wide screen monitor. However, building reports for the mobile app require additional considerations.

## What is a better way to build Power BI reports for mobile?

**TL;DR.** In 2021 the Power BI mobile layout was portrait only with a simplified canvas. Mike Carlo's alternative is a regular report page with a custom size, 600 to 800 pixels wide and as long as you need, viewed with Fit to width, plus a side border so tables do not trap scrolling.

### How do you create a mobile layout in Power BI Desktop?

Select the View ribbon, then select Mobile layout. That opens a phone canvas where you place the visuals from the page. Microsoft Learn's [mobile layout view](https://learn.microsoft.com/power-bi/create-reports/power-bi-create-mobile-optimized-report-mobile-layout-view) article also describes a layout switcher at the bottom of the page, an auto-create mobile layout option, and the same view in the Power BI service.

### What were the limits of the Power BI mobile layout?

At the time of writing in September 2021, the mobile layout was portrait only, visuals could not be stacked, and you had to leave the mobile view to change the page background color. Microsoft Learn now documents a visualizations pane for formatting and a selection pane for layering in mobile layout view, so check the current docs. Per [Microsoft Learn](https://learn.microsoft.com/power-bi/create-reports/power-bi-create-mobile-optimized-report-about), mobile-optimized views show in portrait in the mobile apps, and turning the phone sideways shows the regular page.

### What page size works best for a Power BI mobile report?

From Mike's experimentation, a page 600 to 800 pixels wide meets his needs, and the length can be whatever fits the required visuals, often 1000 to 2000 pixels. Set it in the Format pane under Page size by changing Type to Custom and typing a width and height. Microsoft Learn covers these settings in [Apply page size and settings in a Power BI report](https://learn.microsoft.com/power-bi/create-reports/power-bi-report-display-settings).

### How do you make a long Power BI report page scroll?

Set the page view to Fit to width. On the View ribbon, select Page View, then Fit to width. A narrow, tall page then renders as a scrollable page at full width instead of shrinking to fit the screen.

### How do you stop users getting stuck scrolling inside a table on mobile?

Leave a pixel border on the left, the right, or both, and keep any visual that scrolls, such as a table, out of that border. A table has its own scrolling, so a swipe that starts inside it scrolls the table instead of the page. Mike also adds color to the border, in blocks or a gradient, with a scrim for added clarity.

## The Current State of Mobile

First before we get to the recommendations for mobile reporting developments, let us discuss the current status of building a mobile report. To create a mobile centric view Power BI desktop follow these steps:

1.  Click on the View ribbon
2.  Click on the button labeled Mobile layout

![](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2021/09/image-5.png)

Click on the Mobile Layout

## Portrait Mode Only

This takes you to a new screen where the mobile device is positioned in portrait mode.  At the time of writing this article there are no options to build a mobile view in landscape. If you desire to have a mobile report that can be viewed in landscape mode you actually have to create a normal report view but with a narrower screen.

![](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2021/09/image-6.png)

View of building reports in the mobile view.

## Simplified Build Experience

The report canvas is greatly simplified. Meaning you don’t get all the advanced features of a normal report page. Stacking visuals on top of each other is not an option. Changing the color of the background is not an option on this screen. Instead, to change the mobile page background color you have to leave the mobile view.  Return to desktop mode change the color and then return to the mobile view.

## An Alternative Approach

Due to the limitations mentioned above. We propose that you build a report page with custom dimensions.  From my experimentation a width of a page from 600 to 800 pixels meets my needs. The page length can be as long as you need it so that all the required visuals can fit on the page. Previously pages have grown to 1000 to 2000 pixels in length. 

## How to customize the page size

Follow these instructions to change the page size

1.  **Click** somewhere on the **Report** page to deselect any visuals
2.  Open up the **Visualizations Pane**
3.  **Click** on the **Format** button; the one that looks like a paint roller
4.  **Open** the section named **Page Size**
5.  **Change** the drop down menu for **Type** to be **Custom**
6.  Type in a new **Width** and **Height** for the page

![](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2021/09/image-7.png)

## Change View of Report for scrolling

By making the page narrower but longer, the default view of the report will cause UX challenges. To fix this the report is will need to render as a scrollable object. To do this we adjust the view settings of the page

1.  **Click** on the **View** ribbon
2.  **Click** on the button named **Page View**
3.  A drop down menu will appear
4.  From this dropdown menu **Click** on the option named **Fit to width**

![](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2021/09/image-8.png)

Fit Page to Width

## Other UI / UX Considerations

As a report designer it is important to consider the UI for report consumers. In most reports I design everything that the user can see fits on a single page.  Scrolling on a page is not a major issue.  As we introduce scrolling on mobile we run into issues with some visuals. 

### Table Visuals Cause Issues

Take for example a table visual.  This visual it’s self has scrolling built in. Thus, if you are scrolling a page on mobile when you touch inside the table and swipe up the mobile experience swipes the table visual.  This UX can lead users to get suck inside a table when attempting to scroll the page.

### Table Scrolling Solution

A solution to address users getting stuck inside a table is to provide a pixel boarder. The boarder can be either dual boarders on the left and right or just one boarder on the left or right. Inside this boarder do not place any visuals that would require scrolling, such as a table.

### Adding a Scrim for added Clarity

In addition to just retaining a pixel gap on the sides I recommend also adding some color to the background. The concept of the color either in blocks or via a gradient color. See the following sample scrim for reference.

[Get Scrims in the PowerBI.tips Theme Generator](https://themes.powerbi.tips/)

![](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2021/09/image-4.png)
