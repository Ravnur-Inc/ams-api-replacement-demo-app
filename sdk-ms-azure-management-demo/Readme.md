# VOD sample for .NET (legacy Microsoft.Azure.Management.Media SDK)

This sample runs the same upload, encode and stream flow as the [Azure.ResourceManager.Media sample](../sdk-azure-resource-manager-demo), using the older `Microsoft.Azure.Management.Media` SDK. Use it if your code is still on that SDK. Microsoft no longer updates it, so new projects should start with the Azure.ResourceManager.Media sample.

## Requirements

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- RMS connection values: see [Getting started](../docs/getting-started.md#2-find-your-connection-values)

## Run it

```console
git clone https://github.com/Ravnur-Inc/ams-api-replacement-demo-app.git
cd ams-api-replacement-demo-app/sdk-ms-azure-management-demo

dotnet user-secrets set "Ravnur:SubscriptionId" "<subscription ID>"
dotnet user-secrets set "Ravnur:ResourceGroupName" "<resource group name>"
dotnet user-secrets set "Ravnur:MediaServicesAccountName" "<account name>"
dotnet user-secrets set "Ravnur:ApiEndpoint" "<API endpoint>"
dotnet user-secrets set "Ravnur:ApiKey" "<API key>"

dotnet run
dotnet run <local path or URL of a video or audio file>
```

Environment variables (`Ravnur__ApiKey`, and so on) work too. The app prints a clear HLS/DASH URL, an AES-128 HLS URL and its playback token. Play them in [RavPlayer](https://ravplayer.ravnur.com) or the [hls.js demo](https://hlsjs.video-dev.org/demo/).

## Connecting this SDK to RMS

This SDK takes a `ServiceClientCredentials` object. [RmsApiKeyCredentials.cs](RmsApiKeyCredentials.cs) implements one: it exchanges your API key for a token, adds it to each request and sends the request to your RMS endpoint. Copy it into your project and create the client like this:

```csharp
var credentials = new RmsApiKeyCredentials(
    new Uri("<API endpoint>"),
    "<subscription ID>",
    "<API key>");

var client = new AzureMediaServicesClient(credentials, new HttpClient(), true)
{
    SubscriptionId = "<subscription ID>"
};

// Pass your RMS resource group and account name to each call, as with AMS.
```

All other calls are in [VodProvider.cs](VodProvider.cs).
