---
title: "Copy Power BI Visuals Between Reports"
excerpt: "How do I copy a Power BI visual from one report to another?"
metaDescription: "How to copy a Power BI visual between reports. The 2018 walkthrough uses Edit report and Ctrl+C / Ctrl+V in the service. Desktop can copy between files now."
date: "2018-01-15"
authors:
  - "Mike Carlo"
categories:
  - "Building Reports"
tags:
  - "power-bi"
featuredImage: "./assets/featured.png"
---

## How do I copy a Power BI visual from one report to another?

**TL;DR.** The 2018 post copies a visual in the Power BI service: open both reports, click Edit report, select the visual, press Ctrl+C, switch to the other report in the same browser tab, click Edit report, click the canvas, and press Ctrl+V. At the time, Desktop could not copy a visual between files. Desktop can do that now, and Microsoft's docs describe service copy as staying inside the same report.

### Can I copy a visual between reports in Power BI Desktop?

Not in this 2018 post. It says that feature was not available in Desktop at the time. Current Power BI Desktop can copy a visual with Ctrl+C in one report file and paste it with Ctrl+V in another open report. If the destination model is missing fields, the visual shows an error you can fix.

### How does the 2018 service method work?

Both reports have to be in the Power BI service. Open the source report, click Edit report, select the visual, and press Ctrl+C. Open the destination report in the same browser tab, click Edit report, click the white space on the page, and press Ctrl+V. The demo copies a table visual from a report named Sample 1 to Sample 2.

### Can I copy a whole page, or move a report between workspaces?

No. This post copies one visual, not a page, and it does not move reports between workspaces.

### Can I download the report after I paste the visual?

The 2018 post says File, then Download report (Preview). Download was only available if the report was originally authored in Power BI Desktop. If the report was created in the service, Download report was grayed out.

### Why might paste fail in the service method?

The post says you have to use the same browser tab. The demo used Chrome, and it also mentions Internet Explorer, which is no longer a current browser. It does not show paste working across different tabs.

There are cases when working with Power BI files, that you would want to transfer a visual from one report to another report.  While this feature is not available within the Power BI desktop program as of today, this is available within the PowerBI.com service.

To copy a visual from one report to another, both reports need to be located with the PowerBI.com service.

Navigate to the report where you want to copy the visual from.  In this example I have created two reports, Sample 1 and Sample 2.  I will copy a table visual from Report Sample 1 and paste it into Report Sample 2.  Once you have opened the report **Click** the **Edit report** button on the top navigation bar.  This will change the report into edit mode and provide additional options.

![Navigate to Sample 1 Report](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2018/01/Navigate-to-Sample-1-Report.png)

Navigate to Sample 1 Report

Select the visual you wish to copy and press **CTRL** + **C**, to copy the visual.  Next click on the new report **Sample 2**, in our example, where you want to paste the visual.

![Select Sample 2 Report](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2018/01/Select-Sample-2-Report.png)

Select Sample 2 Report

Again, click the **Edit report** on the report (**Sample 2**) where the visual is being placed.

![Edit Sample 2 Report](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2018/01/Edit-Sample-2-Report.png)

Edit Sample 2 Report

Finally, click anywhere on the white space within the report page and press **CTRL** + **V** to paste the visual into the new report.

![Paste Visual to Sample 2 Report](https://powerbitips03.blob.core.windows.net/blobpowerbitips03/wp-content/uploads/2018/01/Paste-Visual-to-Sample-2-Report.png)

Paste Visual to Sample 2 Report

That is it.  You have successfully moved a visual from one report to another.

#### Points to Consider:

1.  Both the Copy From report and the Copy To reports need to be in the PowerBI.com service.
2.  Once you have copied the visual over to the new report you can download the report by clicking **File**, then selecting **Download report** **(Preview)**.  You can only download reports from PowerBI.com, if the report was originally authored by the Power BI Desktop program.  If the report is made using the PowerBI.com service, the download report option will be grayed out.
3.  When coping from one report to another, you have to use the same tab in either internet explorer or chrome.  For this demo I used google chrome and was able to copy and paste the visual between report pages.

I hope you enjoyed this little trick.  Please share it with someone else that might find this valuable.
