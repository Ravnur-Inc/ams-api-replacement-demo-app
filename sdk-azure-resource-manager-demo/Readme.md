# VOD sample for .NET (Azure.ResourceManager.Media)

This console app uploads a video to RMS, encodes it, and prints streaming URLs, using the `Azure.ResourceManager.Media` SDK. It is the recommended starting point for .NET.

It runs these steps:

1. Creates a transform with three H.264 layers (720p, 540p, 360p), 128 kbps AAC audio and JPG thumbnails
2. Creates an input asset and uploads your file, or uses an HTTPS URL as the job input
3. Creates an output asset and submits an encoding job, then waits for it to finish
4. Creates two streaming locators: clear HLS/DASH with downloads, and AES-128 encrypted HLS
5. Prints the streaming URLs and a playback token for the encrypted stream

## Requirements

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- RMS connection values: see [Get access and an API key](https://docs.ravnur.com/rms/get-started/get-access-and-an-api-key)

## Run it

1. Clone the repo and open this folder:

   ```console
   git clone https://github.com/Ravnur-Inc/ravnur-media-services-samples.git
   cd ravnur-media-services-samples/sdk-azure-resource-manager-demo
   ```

2. Set your connection values. User secrets keep them out of source control:

   ```console
   dotnet user-secrets set "Ravnur:SubscriptionId" "<subscription ID>"
   dotnet user-secrets set "Ravnur:ResourceGroupName" "<resource group name>"
   dotnet user-secrets set "Ravnur:MediaServicesAccountName" "<account name>"
   dotnet user-secrets set "Ravnur:ApiEndpoint" "<API endpoint>"
   dotnet user-secrets set "Ravnur:ApiKey" "<API key>"
   ```

   Environment variables work too, with a double underscore: `Ravnur__ApiKey`, and so on.

3. Run it. Without arguments it encodes the bundled `DefaultInput/ForBiggerBlazes.mp4`:

   ```console
   dotnet run
   dotnet run <local path or URL of a video or audio file>
   ```

   For large files, pass a URL: RMS downloads it directly, and the app avoids its own 100-second upload timeout.

The output looks like this:

![Sample output](console-output.png)

A job can wait in the `Queued` state for a few minutes while an encoding node starts. On the shared test environment it can take longer if other jobs are running.

## Play the result

- HLS: [RavPlayer](https://ravplayer.ravnur.com) (also plays the AES-128 stream with the printed token) or the [hls.js demo](https://hlsjs.video-dev.org/demo/)
- DASH: the [dash.js reference player](https://reference.dashif.org/dash.js/latest/samples/dash-if-reference-player/index.html) or the [Shaka Player demo](https://shaka-player-demo.appspot.com/)

## Code to look at

- [RmsApiKeyCredentials.cs](RmsApiKeyCredentials.cs): exchanges your API key for a token. Copy this class into your own project.
- [VodProvider.cs](VodProvider.cs): every API call, including the transform definition in `CreateTransformAsync`. Change it to try your own encoding settings.

Connecting the SDK to RMS:

```csharp
ArmClient armClient = new ArmClient(
    new RmsApiKeyCredentials(
        authorityUri: new Uri(_rmsOptions.ApiEndpoint),
        subscriptionId: _rmsOptions.SubscriptionId,
        apiKey: _rmsOptions.ApiKey),
    _rmsOptions.SubscriptionId,
    new ArmClientOptions
    {
        Environment = new ArmEnvironment(new Uri(_rmsOptions.ApiEndpoint), "test"),
    });

var account = armClient.GetMediaServicesAccountResource(
    MediaServicesAccountResource.CreateResourceIdentifier(
        _rmsOptions.SubscriptionId,
        _rmsOptions.ResourceGroupName,
        _rmsOptions.MediaServicesAccountName));
```

## Related docs

- [Use your Azure SDK code with RMS](https://docs.ravnur.com/rms/get-started/use-your-azure-sdk-code)
- [Encode a video with a transform and a job](https://docs.ravnur.com/rms/guides/encode/encode-a-video-with-a-transform-and-a-job)
- [Encrypt video with AES-128](https://docs.ravnur.com/rms/guides/protect/encrypt-video-with-aes-128)
- [Play streams with Ravnur Player](https://docs.ravnur.com/rms/guides/publish/play-streams-with-ravnur-player)
