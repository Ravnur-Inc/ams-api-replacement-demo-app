# Ravnur Media Services (RMS) samples and docs

Ravnur Media Services (RMS) is a video API for encoding, streaming, content protection and live streaming on Microsoft Azure. RMS runs inside **your own Azure tenant** as a managed application, or as SaaS hosted by Ravnur. Either way, Ravnur operates and updates it for you.

This repository holds the getting-started guide, feature guides and runnable sample apps for RMS. It is not the RMS source code.

> [!TIP]
> Want to try RMS? Email [info@ravnur.com](mailto:info@ravnur.com) for access to Ravnur's test environment or a proof of concept in your own Azure tenant.

## Who uses RMS

- **Software vendors (ISVs)** that need video inside their product, such as learning platforms, clinical systems and inspection software. RMS can create a separate account per end customer through the API.
- **Organizations with their own apps** that want encoding and streaming in their own Azure subscription, with their own storage and their own Azure bill.
- **Teams coming from Azure Media Services (AMS).** The RMS VOD API uses the AMS v3 API shape, so existing AMS code and the Azure SDKs work with a credential change. See [Coming from AMS](docs/coming-from-ams.md).

## What RMS does

| Area | Capabilities |
| --- | --- |
| Video on demand | Upload, encode with custom transforms (H.264/AAC MP4, multiple bitrates, thumbnails), HLS and MPEG-DASH streaming, downloads |
| Live streaming | RTMP, RTMPS and SRT ingest; passthrough and adaptive bitrate; DVR; recordings saved as on-demand assets; live captions. New live work uses the [v2 live streaming API](docs/guides/live-streaming.md). |
| Content protection | AES-128 encryption with token authorization; multi-DRM (Widevine, PlayReady, FairPlay) through EZDRM |
| Captions and media insights | Speech-to-text captions and full Azure AI Video Indexer insights, with your choice of analysis level |
| Storage | Your own Azure Storage accounts, several per RMS account, connected by managed identity |
| Events | Azure Event Grid notifications for every job state change |
| Delivery | Azure Front Door with caching, custom domains, or your own CDN |
| Multi-tenancy | Create and manage RMS accounts per customer through the API |

## Deployment options

| Option | Where it runs | Who pays for Azure | Who operates it |
| --- | --- | --- | --- |
| Managed application from the Azure Marketplace | A dedicated resource group in your Azure subscription | You, on your Azure bill | Ravnur |
| Ravnur-hosted SaaS | Ravnur's Azure tenant | Included in Ravnur's fees | Ravnur |

For the managed application, Ravnur's support and updates start at **$499 per month**. It can be bought through the Azure Marketplace and counted toward your Azure commitment. Encoding, streaming and storage run on Azure services in your subscription, so those costs appear on your Azure invoice. Encoding nodes scale down when idle. DRM licenses, if you use DRM, are billed separately by EZDRM. Ask [info@ravnur.com](mailto:info@ravnur.com) for SaaS pricing.

## Quick start: encode and stream your first video

You need RMS credentials (from Ravnur, or from your own deployment) and the .NET 10 SDK or Node.js 18+.

1. Get your connection details from the RMS Console: [Getting started](docs/getting-started.md).
2. Clone this repo and pick a sample:

   ```console
   git clone https://github.com/Ravnur-Inc/ams-api-replacement-demo-app.git
   cd ams-api-replacement-demo-app/sdk-azure-resource-manager-demo
   ```

3. Set your credentials (PowerShell shown; use `export` on macOS/Linux):

   ```console
   $env:Ravnur__SubscriptionId="<subscription ID>"
   $env:Ravnur__ResourceGroupName="<resource group name>"
   $env:Ravnur__MediaServicesAccountName="<account name>"
   $env:Ravnur__ApiEndpoint="<API endpoint>"
   $env:Ravnur__ApiKey="<API key>"
   ```

4. Run it. Without arguments it encodes the bundled sample video:

   ```console
   dotnet run
   dotnet run <local path or URL of your own video>
   ```

5. Paste the HLS URL it prints into [RavPlayer](https://ravplayer.ravnur.com) or the [hls.js demo player](https://hlsjs.video-dev.org/demo/).

The sample creates a transform (three video bitrates, one audio track, thumbnails), uploads and encodes your file, and prints a clear streaming URL plus an AES-128 encrypted one with its playback token.

## Sample apps

| Sample | Language | Shows |
| --- | --- | --- |
| [sdk-azure-resource-manager-demo](sdk-azure-resource-manager-demo) | C#, `Azure.ResourceManager.Media` | Upload, encode, stream, AES-128. **Start here for .NET.** |
| [sdk-ms-azure-management-demo](sdk-ms-azure-management-demo) | C#, `Microsoft.Azure.Management.Media` (legacy SDK) | Same flow for code still on the older Azure SDK |
| [node-js-demo](node-js-demo) | Node.js, `@azure/arm-mediaservices` | Upload, encode, stream, AES-128 |
| [rest-api-demo](rest-api-demo) | Browser JavaScript, plain REST | VOD upload and live events without any SDK, including long-running operations |
| [rms-live-demo-app](rms-live-demo-app) | C# | Live event with RTMP or SRT, passthrough or ABR, live captions, streamed by FFmpeg |
| [event-grid-sample](event-grid-sample/webjobs-storage-queue) | C# | Reading RMS job events from an Event Grid subscription |
| [jobs-completion-notifier](jobs-completion-notifier) | Python | Re-sending job completion events for a list of jobs |

The live samples use the v1 live API. New live streaming projects should use the [v2 live streaming API](docs/guides/live-streaming.md).

## Documentation

- [Getting started](docs/getting-started.md): access, credentials, your first API call
- [Concepts and architecture](docs/concepts.md)
- [API reference](docs/api-reference.md)
- Guides
  - [Encoding and video on demand](docs/guides/encoding-and-vod.md)
  - [Live streaming](docs/guides/live-streaming.md)
  - [Content protection: AES-128 and DRM](docs/guides/content-protection.md)
  - [Storage accounts](docs/guides/storage-accounts.md)
  - [Event Grid notifications](docs/guides/events-and-webhooks.md)
  - [Streaming endpoints, domains and CDN](docs/guides/cdn-and-domains.md)
  - [Captions and Video Indexer](docs/guides/captions-and-ai.md)
  - [Accounts per customer (ISVs)](docs/guides/multi-tenant-isv.md)
- [Coming from Azure Media Services](docs/coming-from-ams.md)
- [FAQ](docs/faq.md)
- [Ravnur Knowledge Base](https://docs.ravnur.com/hc/en-us/categories/16039972389778-Ravnur-Media-Services-RMS): RMS Console how-tos

## About Ravnur

Ravnur has built video platforms on Azure for more than a decade, for government agencies and commercial companies. Besides RMS, Ravnur offers the Ravnur Media Platform (RMP), an enterprise video portal with live streaming, and [RavPlayer](https://ravplayer.ravnur.com), a free HTML5 player. Ravnur solutions are available in the Azure Marketplace, so customers can buy them from their existing Azure commitment.

Questions: [info@ravnur.com](mailto:info@ravnur.com) (sales) · [support@ravnur.com](mailto:support@ravnur.com) (support)
