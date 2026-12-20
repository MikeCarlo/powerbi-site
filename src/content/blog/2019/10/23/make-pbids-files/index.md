---
title: "What Is a PBIDS File? How to Make One"
excerpt: "In October of 2019 Power BI released a new file type, PBIDS. The Power BI Desktop Source (PBIDS) file is a JSON object file that aids users connecting..."
date: "2019-10-23"
authors:
  - "Mike Carlo"
categories:
  - "Building Reports"
tags:
  - "power-bi"
metaDescription: "A PBIDS file is a Power BI Desktop data source file: JSON that opens Desktop already pointed at one data source. What it holds and how to make one."
featuredImage: "./assets/featured.png"
---

In October of 2019 Power BI released a new file type, PBIDS. The Power BI Desktop Source (PBIDS) file is a JSON object file that aids users connecting to data sources. In true PowerBI.Tips fashion we have of course, made a tool for that.

## What is a PBIDS file?

**TL;DR.** A PBIDS file is a Power BI Desktop Source file, a small JSON file with a .pbids extension that tells Power BI Desktop which data source to connect to. Power BI released the file type in October 2019. Open one and Desktop asks for credentials, then shows the Navigator so you pick the tables.

### What is inside a PBIDS file?

A JSON object with a version and a connections array. Each connection has details with a protocol, such as analysis-services or folder, and an address, such as a server name. Microsoft Learn says you can also set the connection mode to DirectQuery or Import, and that the file does not include authentication information or table and schema information. See [Use PBIDS files to get data](https://learn.microsoft.com/power-bi/connect-data/desktop-data-sources#use-pbids-files-to-get-data) on Microsoft Learn.

### What happens when someone opens a PBIDS file?

Power BI Desktop prompts for credentials to connect to the data source in the file, then opens the Navigator so the user selects the tables to load. If the file does not specify a database or connection mode, the user picks those too. Microsoft Learn positions PBIDS files as a way to streamline Get Data for new or beginner report creators.

### How do I create a PBIDS file?

Microsoft Learn recommends exporting one from a PBIX file that already connects to the data: in Power BI Desktop, select File, Options and settings, Data source settings, choose the data source, and select Export PBIDS. You can also write the JSON in a text editor and save it with the .pbids extension. This post introduced Connections, the PowerBI.tips tool for building these files from templates.

### Can a PBIDS file connect to more than one data source?

No. Microsoft Learn says PBIDS files currently support a single data source in one file, and specifying more than one data source results in an error. The file type supports the data connections Power BI Desktop supports, except Wiki URLs, Live Connect, and Blank Query.

### Does a PBIDS file store credentials or tables?

No. Per Microsoft Learn, a PBIDS file does not include authentication information or table and schema information. Each person who opens it signs in to the data source, then picks tables in the Navigator.

## Introducing Connections

Today we release the new tool called Connections. It can be found at [https://connections.powerbi.tips/](https://connections.powerbi.tips/) . With this tool you can use our predefined templates or customize one of your own file. To learn more about this sweet sweet JSON editing tool check out the following YouTube Video:

<iframe width="560" height="315" src="https://www.youtube.com/embed/0ZRbipyigng" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

## Technical Details

For more information on the Power BI Desktop Source file check out these links:

*   Announcement of release of PBIDS: [https://powerbi.microsoft.com/en-us/blog/power-bi-desktop-october-2019-feature-summary/#pbids](https://powerbi.microsoft.com/en-us/blog/power-bi-desktop-october-2019-feature-summary/#pbids)
*   Documentation on PBIDS files: [https://docs.microsoft.com/en-us/power-bi/desktop-data-sources#using-pbids-files-to-get-data](https://docs.microsoft.com/en-us/power-bi/desktop-data-sources#using-pbids-files-to-get-data)
*   Full documentation on Data Source Reference specification: [https://docs.microsoft.com/en-us/azure/data-catalog/data-catalog-dsr#data-source-reference-specification](https://docs.microsoft.com/en-us/azure/data-catalog/data-catalog-dsr#data-source-reference-specification)
