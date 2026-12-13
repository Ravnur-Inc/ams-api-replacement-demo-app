# FAQ

## Product

**What is RMS?**
A video API on Azure for encoding, streaming, content protection and live streaming. It runs as a managed application in your Azure subscription, or as SaaS hosted by Ravnur, and Ravnur operates it in both cases.

**Do I need to have used Azure Media Services?**
No. RMS uses the AMS v3 API shape for video on demand, which helps AMS users, but new customers start from the [getting started guide](getting-started.md) like anyone else.

**Which streaming protocols are supported?**
HLS and MPEG-DASH. Smooth Streaming is not supported.

**Which input formats and codecs can RMS encode?**
The input formats AMS accepted. The standard output is H.264 video with AAC audio in MP4. If a file you need is rejected, tell [Ravnur Support](mailto:support@ravnur.com).

**Can I define my own encoding settings?**
Yes, with custom transforms. See [Encoding and video on demand](guides/encoding-and-vod.md).

**Which live ingest protocols are supported?**
RTMP, RTMPS and SRT on the v2 live streaming API. The v1 live API also accepts RTSP. See [Live streaming](guides/live-streaming.md).

**Do you support encryption and DRM?**
AES-128 is built in. Widevine, PlayReady and FairPlay are supported through EZDRM. See [Content protection](guides/content-protection.md).

## Deployment and security

**Where is my media stored?**
In Azure Storage accounts you own, which you can connect to RMS by managed identity. See [Storage accounts](guides/storage-accounts.md).

**How does authentication work?**
You exchange an RMS API key for a short-lived JWT at `/auth/token`, then send it as a bearer token. No Entra ID app registration is needed. See [Getting started](getting-started.md#3-get-an-access-token).

**How does RMS scale?**
Encoding jobs queue up and the encoding node pool adds nodes up to a maximum you choose. Streaming is served through Azure Front Door, with caching or your own CDN taking most of the load. See [Concepts and architecture](concepts.md#scaling).

**Can I try RMS before buying?**
Yes. Ravnur can give you access to its test environment, or run a proof of concept in your own Azure tenant. Email [info@ravnur.com](mailto:info@ravnur.com).

**Can I serve each of my customers from a separate account?**
Yes. See [Accounts per customer](guides/multi-tenant-isv.md).

## Pricing

**How is RMS priced?**
For the managed application, Ravnur's support and updates start at $499 per month, payable through the Azure Marketplace. Encoding, streaming and storage run on Azure services in your subscription and appear on your Azure bill. Ask [info@ravnur.com](mailto:info@ravnur.com) for SaaS pricing.

**Are there other costs?**
DRM licenses, if you use DRM, are billed by EZDRM. Video Indexer, if you use it for captions and insights, is billed by Azure to your Video Indexer account.
