# Live streaming sample for .NET (v1 live API)

This console app creates an RMS live event, streams a local video file into it with FFmpeg, and prints playback URLs. It uses the v1 live API through the `Azure.ResourceManager.Media` SDK.

> [!NOTE]
> New live streaming projects should use the **v2 live streaming API**, which has more features and is simpler to use. See [Run a live event with API v2](https://docs.ravnur.com/rms/guides/live/run-a-live-event-with-api-v2).

You choose:

- **Ingest:** RTMP/RTMPS or SRT (the bundled FFmpeg command streams RTMP or SRT)
- **Output:** passthrough (the encoder's stream as is) or adaptive bitrate at 720p
- **Live captions:** on or off, with the spoken language (passthrough only)

## Requirements

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- FFmpeg on your `PATH` (`brew install ffmpeg`, `choco install ffmpeg`, `apt install ffmpeg`, or a build from [ffmpeg.org](https://ffmpeg.org/download.html)). Check with `ffmpeg -version`.
- RMS connection values: see [Get access and an API key](https://docs.ravnur.com/rms/get-started/get-access-and-an-api-key)

## Run it

1. Clone the repo and open the project folder:

   ```console
   git clone https://github.com/Ravnur-Inc/ravnur-media-services-samples.git
   cd ravnur-media-services-samples/rms-live-demo-app/rms-live-demo-app
   ```

2. Set your connection values:

   ```console
   dotnet user-secrets set "Ravnur:SubscriptionId" "<subscription ID>"
   dotnet user-secrets set "Ravnur:ResourceGroupName" "<resource group name>"
   dotnet user-secrets set "Ravnur:MediaServicesAccountName" "<account name>"
   dotnet user-secrets set "Ravnur:ApiEndpoint" "<API endpoint>"
   dotnet user-secrets set "Ravnur:ApiKey" "<API key>"
   ```

3. Run it and answer the prompts:

   ```console
   dotnet run
   ```

   ```text
   Please select live ingest type:  1. RTMP/RTMPS  2. SRT
   Please select live output type:  1. Passthrough  2. Adaptive bitrate 720p
   Enable live transcription (closed captions)? (y/N)
   Transcription language (e.g. en-US) [en-US]:
   ```

![Sample output](live-app-demo.png)

## What happens

1. The app creates (or reuses) a live event, a recording asset, a live output and a streaming locator. The recording goes to the account's primary storage account.
2. It starts the event. With no live node running yet, this can take up to about five minutes.
3. It reads the ingest URL and stream key from the event and starts FFmpeg in a new window, looping `InputFiles/Castilian.mp4`.
4. It prints HLS and DASH playback URLs.
5. Press any key to stop the event. The same URLs then play the recording.

Play HLS in [RavPlayer](https://ravplayer.ravnur.com) or the [hls.js demo](https://hlsjs.video-dev.org/demo/), and DASH in the [Shaka Player demo](https://shaka-player-demo.appspot.com/).

## Code to look at

[LiveRunner.cs](rms-live-demo-app/LiveRunner.cs) holds every call. Two RMS-specific details:

- **SRT settings.** The Azure SDK has no SRT fields, so RMS returns them in the live event's tags (`IngestOptions.SrtStreamId`, `IngestOptions.SrtPassphrase`, `IngestOptions.SrtLatency`, `IngestOptions.SrtMaxBW`). The app builds the SRT caller URL from them.
- **Live captions.** A `LiveEventTranscription` with a language code on the live event adds a WebVTT caption track. Because the app reuses events by name, it updates the transcription setting on a reused event when your answer differs from last time.

Start and stop are long-running operations; `WaitUntil.Completed` makes the SDK wait until they finish.

## Related docs

- [Run a live event with the Azure-compatible API](https://docs.ravnur.com/rms/guides/live/run-a-live-event-with-the-azure-compatible-api)
- [Add AI live captions](https://docs.ravnur.com/rms/guides/live/add-ai-live-captions)
- [Run a live event with API v2](https://docs.ravnur.com/rms/guides/live/run-a-live-event-with-api-v2)
