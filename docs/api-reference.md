# API reference

RMS has two APIs on the same endpoint, sharing accounts, API keys and storage:

| API | Path | Use it for |
| --- | --- | --- |
| v1 | `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Media/mediaServices/{account}/...` | Video on demand: assets, transforms, jobs, locators, policies, filters, accounts. Also the original live events API. |
| v2 live streaming | `/api/v2/account/{accountName}/live` | All new live streaming work. See [Live streaming](guides/live-streaming.md). |

## v1 API

The v1 API follows the Azure Media Services v3 REST API, version `2022-08-01`, operation for operation. Request and response bodies, URL structure and error formats match, so the Azure SDKs for .NET, Node.js, Python and Java can call it once they use an RMS credential (see [Getting started](getting-started.md#3-get-an-access-token)).

- **RMS reference:** [Ravnur Knowledge Base](https://docs.ravnur.com/hc/en-us/categories/16039972389778-Ravnur-Media-Services-RMS), with an article per operation (for example [Asset Create Or Update](https://docs.ravnur.com/hc/en-us/articles/22396926975506-Asset-Create-Or-Update) and [API authentication](https://docs.ravnur.com/hc/en-us/articles/20199019452690-RMS-API-Authentication)).
- **Request and response schemas:** the [Media Services OpenAPI specification](https://github.com/Azure/azure-rest-api-specs/tree/main/specification/mediaservices) that Microsoft keeps on GitHub.

### Supported operations

| Resource | Status | Notes |
| --- | --- | --- |
| Accounts | Supported | Creating accounts through the API is switched on per deployment; see [Accounts per customer](guides/multi-tenant-isv.md) |
| Assets | Supported | Including `listContainerSas` for uploads and `listStreamingLocators` |
| Transforms and jobs | Supported | Inputs: `JobInputAsset` and `JobInputHttp`. One media file per job input. Built-in presets plus custom `StandardEncoderPreset`, and `AudioAnalyzerPreset` through Video Indexer |
| Streaming locators | Supported | |
| Streaming policies and content key policies | Supported | AES-128 envelope and DRM through EZDRM |
| Streaming endpoints | Partly | One predefined endpoint, `default`. You can change its host name; you can't create or delete endpoints |
| Account filters and asset filters | Supported | Track filters on `Name`, `Type` and `Bitrate`; presentation time range trimming |
| Live events and live outputs | Supported | v1 live API. New projects should use v2 |
| Query options | Supported | OData `$filter`, `$orderby` and paging, as in AMS |
| Smooth Streaming | Not supported | HLS and MPEG-DASH only |

### Where RMS differs from AMS

- **Authentication:** an RMS API key swapped for a JWT at `/auth/token`. No Entra ID app or service principal.
- **Host:** your RMS API endpoint instead of `management.azure.com`.
- **Live ingest:** SRT and RTSP in addition to RTMP, with SRT settings in the live event's tags.
- **Live captions:** a `transcriptions` entry on the live event produces a WebVTT track.
- **Long-running operations:** live event start and stop return `202 Accepted` and follow the standard [Azure asynchronous operation contract](https://learn.microsoft.com/azure/azure-resource-manager/management/async-operations). The Azure SDKs handle this; the [REST sample](../rest-api-demo/README.md#long-running-operations) shows how to do it by hand.

## Errors

Errors use the Azure format, `{"error": {"code": "...", "message": "..."}}`, with standard HTTP status codes. Long-running operations report failures in the operation status document.
