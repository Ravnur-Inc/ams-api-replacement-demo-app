> [!WARNING]
> **Archived.** This guide describes moving a live Azure Media Services account to RMS in 2024. AMS was retired on 30 June 2024 and its accounts have been deleted, so the AMS-side steps no longer work. For current guidance see [Migrate from Azure Media Services](https://docs.ravnur.com/rms/deploy/migrate-from-azure-media-services) on docs.ravnur.com.

# Post-migration checklist

On this page, you can find the migration checklist explaining what has been prepared by following the [Complete Migration Guide to RMS](app-migration.md). You will also get some insights on the recommended go-live approaches.


### **Migration checklist**

The Azure Media Services (AMS) storage accounts are registered in the RMS system by following this step:

1.  [Register Your AMS Storage Account(s) in RMS](https://docs.ravnur.com/rms/guides/upload/connect-your-own-storage-account) ✅
    

All RMS compatibility code changes are done:

2.  [Connect your application to RMS](app-migration.md#2-migrate-your-application) ✅
    
3.  [Replace Azure Media Player with Another Player](app-migration.md#3-replace-azure-media-player-with-another-player) ✅  
    

The AMS metadata is migrated to the RMS system by following this step:

4.  [AMS Account Data Migration to RMS](data-migration.md) ✅
    

The Content Delivery Network (CDN) is configured for the RMS endpoint once you are done with:

5.  [Update CDN configuration](app-migration.md#5-update-cdn-configuration) ✅
    
---

### User-Side Compatibility Configuration:

Before going live, it is worth carefully assessing media service configurations to ensure compatibility with RMS. This entails considering all features and structures unique to their application.

Here are some examples of adjustments not covered by the RMS migration process:

*   **Proxy setup for AES encrypted streaming on IOS/OSX devices.**
    

For additional context, you may refer to the instructions:

[Token-authorized AES-encrypted HLS streams work in Safari](https://azure.microsoft.com/fr-fr/blog/how-to-make-token-authorized-aes-encrypted-hls-stream-working-in-safari/) (Azure blog)

[HLS Proxy service for AES encrypted HLS stream for RMS](https://github.com/Ravnur-Inc/hls-proxy-aes-service)

*   **DRM configurations to protect your media content across different platforms and devices.** Navigate to “[How to configure and test the DRM feature](https://docs.ravnur.com/rms/guides/protect/encrypt-video-with-aes-128)” to learn more.
    
*   **Encrypted AMS V2 assets decryption**
    
It's essential to thoroughly review their entire application setup to identify any such custom configurations requiring adjustment to align with RMS compatibility.

---

### **Post-Migration release procedure**

At this point, you've confirmed that your application operates properly with RMS and successfully migrated your AMS account data to RMS. Now, it's time to switch your production application to an RMS account. While the procedure may vary depending on your system, the following are recommended instructions:

*   **Deploy New Application Version:**  
    Deploy a new version of your application that is configured to use RMS instead of AMS.
    
*   **Replace Streaming URL host name:**  
    Replacing AMS streaming endpoint host name with RMS endpoint host name.
    

> [!NOTE]
> This is a different process from configuring the Content Delivery Network (CDN), which ensures that requests are routed to the correct origin (RMS). The current task involves updating all internal references to the media content within your application to point to the new domain correctly.

*   **Modify the application to use RMS credentials**
    

Ensure that the application can perform its tasks with RMS after the previous [User-Side Compatibility Configuration](#user-side-compatibility-configuration) is completed.

*   Optional - **Sync latest AMS changes:**
    

> [!NOTE]
> If no videos/data were updated since the AMS metadata migration (the service was on freeze), there is no need for this step.

1.  Access the migration panel in the [RMS Console](https://docs.ravnur.com/rms/get-started/get-access-and-an-api-key) and press the “Data migration" button.
    
2.  Press the "Sync Latest Changes" button to migrate recent changes made since the previous migration run.
    

![screenshot](img/rms-console.png)

 It triggers the migration process to synchronize any new items from the source Azure Media Services (AMS) account since the previous migration run. This ensures that any additions made to the source AMS account after the last migration are captured and migrated to the destination RMS account.

---
All done! You have prepared your media service application to take advantage of RMS. By migrating all necessary data and updating core settings, you've made a successful transition. Your application is now fully operational with RMS, ready for production use.
