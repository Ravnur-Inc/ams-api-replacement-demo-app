# Ravnur Media Services code samples

[![CI](https://github.com/Ravnur-Inc/ravnur-media-services-samples/actions/workflows/ci.yml/badge.svg)](https://github.com/Ravnur-Inc/ravnur-media-services-samples/actions/workflows/ci.yml)

Runnable code samples for [Ravnur Media Services (RMS)](https://docs.ravnur.com/rms/get-started/what-is-rms), a video API for encoding, streaming, content protection and live streaming that runs in your own Azure subscription. RMS uses the Azure Media Services v3 API shape, so the samples call it with the standard Azure SDKs for .NET, Node.js and Python, or with plain REST.

> [!IMPORTANT]
> **Documentation is at [docs.ravnur.com](https://docs.ravnur.com).** It has the concepts, guides and API reference. This repository holds only the sample code and the steps to run it.

## Samples

| Sample | Language and package | What it shows | Docs |
| --- | --- | --- | --- |
| [sdk-azure-resource-manager-demo](sdk-azure-resource-manager-demo) | C#, `Azure.ResourceManager.Media` | Upload, encode with a custom transform, stream as HLS and DASH, AES-128 encryption. **Start here for .NET.** | [Encode a video with a transform and a job](https://docs.ravnur.com/rms/guides/encode/encode-a-video-with-a-transform-and-a-job) |
| [sdk-ms-azure-management-demo](sdk-ms-azure-management-demo) | C#, `Microsoft.Azure.Management.Media` (legacy) | The same flow for code still on the older Azure SDK | [Use your Azure SDK code with RMS](https://docs.ravnur.com/rms/get-started/use-your-azure-sdk-code) |
| [node-js-demo](node-js-demo) | Node.js, `@azure/arm-mediaservices` | Upload, encode, stream, AES-128 encryption | [Use your Azure SDK code with RMS](https://docs.ravnur.com/rms/get-started/use-your-azure-sdk-code) |
| [rest-api-demo](rest-api-demo) | Browser JavaScript, plain REST | Video upload and live events without an SDK, including long-running operations | [API overview](https://docs.ravnur.com/rms/api-reference/basics/overview) |
| [rms-live-demo-app](rms-live-demo-app) | C#, `Azure.ResourceManager.Media` | A live event with RTMP or SRT ingest, passthrough or adaptive bitrate, and live captions, fed by FFmpeg | [Run a live event with the Azure-compatible API](https://docs.ravnur.com/rms/guides/live/run-a-live-event-with-the-azure-compatible-api) |
| [event-grid-sample](event-grid-sample/webjobs-storage-queue) | C#, Azure WebJobs | Reading RMS job events from an Event Grid subscription | [React to job events with Event Grid](https://docs.ravnur.com/rms/guides/automate/react-to-job-events-with-event-grid) |
| [jobs-completion-notifier](jobs-completion-notifier) | Python | Re-sending job completion events for a list of jobs | [Event Grid event types](https://docs.ravnur.com/rms/api-reference/basics/event-grid-event-types) |

The live samples use the Azure-compatible live API. New live streaming projects should use API v2: see [Run a live event with API v2](https://docs.ravnur.com/rms/guides/live/run-a-live-event-with-api-v2).

## Quick start

You need an RMS account and API key ([Get access and an API key](https://docs.ravnur.com/rms/get-started/get-access-and-an-api-key)) and the [.NET 10 SDK](https://dotnet.microsoft.com/download).

```console
git clone https://github.com/Ravnur-Inc/ravnur-media-services-samples.git
cd ravnur-media-services-samples/sdk-azure-resource-manager-demo

dotnet user-secrets set "Ravnur:SubscriptionId" "<subscription ID>"
dotnet user-secrets set "Ravnur:ResourceGroupName" "<resource group name>"
dotnet user-secrets set "Ravnur:MediaServicesAccountName" "<account name>"
dotnet user-secrets set "Ravnur:ApiEndpoint" "<API endpoint>"
dotnet user-secrets set "Ravnur:ApiKey" "<API key>"

dotnet run
```

The app encodes the bundled sample video and prints HLS and DASH streaming URLs, plus an AES-128 encrypted URL and its playback token. Play them in [RavPlayer](https://ravplayer.ravnur.com). Each sample's README has its own steps.

## Get help

- Documentation: [docs.ravnur.com](https://docs.ravnur.com)
- Try RMS or ask about pricing: info@ravnur.com
- Support for RMS customers: support@ravnur.com
- Problems with a sample: [open an issue](https://github.com/Ravnur-Inc/ravnur-media-services-samples/issues)

Licensed under the [Apache License 2.0](LICENSE).
