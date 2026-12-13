# Coming from Azure Media Services

Microsoft retired Azure Media Services (AMS) on 30 June 2024. RMS was built on the AMS v3 API, so code written for AMS runs against RMS with a credential change, and media that AMS encoded can be streamed by RMS without re-encoding.

## What stays the same

- **The API.** RMS implements the AMS v3 REST API (`2022-08-01`): the same URLs, request bodies, responses and errors. See [API reference](api-reference.md) for what is supported.
- **The SDKs.** `Azure.ResourceManager.Media`, `Microsoft.Azure.Management.Media`, `@azure/arm-mediaservices` and `azure-mgmt-media` all work.
- **Your storage.** AMS left your assets in your storage accounts. RMS reads the AMS output layout, so encoded assets don't need re-encoding.
- **Event Grid.** RMS publishes the same job event types and payloads. See [Event Grid notifications](guides/events-and-webhooks.md).

## What changes

| Area | AMS | RMS |
| --- | --- | --- |
| Authentication | Microsoft Entra ID service principal or managed identity | RMS API key, swapped for a JWT at `/auth/token` |
| API host | `management.azure.com` | Your RMS API endpoint |
| Streaming host | `*.streaming.media.azure.net` (no longer exists) | Your RMS Front Door host, your own domain or your CDN |
| Player | Azure Media Player (retired) | Any HLS or DASH player, such as [RavPlayer](https://ravplayer.ravnur.com), hls.js or Shaka Player |
| Streaming endpoints | Several, created and scaled by you | One endpoint, `default`, whose host name you can change |

## Switch your code

Replace the credential and point the SDK at your RMS endpoint. With `Azure.ResourceManager.Media`:

```csharp
var armClient = new ArmClient(
    new RmsApiKeyCredentials(new Uri(apiEndpoint), subscriptionId, apiKey),
    subscriptionId,
    new ArmClientOptions { Environment = new ArmEnvironment(new Uri(apiEndpoint), "rms") });
```

Copy `RmsApiKeyCredentials` from the sample for your SDK:

- [Azure.ResourceManager.Media (C#)](../sdk-azure-resource-manager-demo/RmsApiKeyCredentials.cs)
- [Microsoft.Azure.Management.Media (C#)](../sdk-ms-azure-management-demo/RmsApiKeyCredentials.cs)
- [@azure/arm-mediaservices (Node.js)](../node-js-demo/RmsApiKeyCredentials.js)
- [azure-mgmt-media (Python)](../jobs-completion-notifier/RmsApiKeyCredentials.py)

The rest of your AMS code stays as it is.

## Bring back your existing media

If your AMS storage accounts still hold encoded assets:

1. Register the storage accounts with RMS: [Storage accounts](guides/storage-accounts.md).
2. Contact [Ravnur Support](mailto:support@ravnur.com) to bring the existing assets into your RMS account, so you can create streaming locators for them again.
3. Update stored streaming URLs to your new streaming host. Old `streaming.media.azure.net` links no longer resolve.

## Archived migration guides

The step-by-step guides Ravnur published for moving live AMS accounts to RMS in 2024 are kept in [archive/ams-migration](archive/ams-migration) for reference. Their AMS-side steps no longer work, because AMS accounts have been deleted.
