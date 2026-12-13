# Encoding and video on demand

To publish a video you upload it to an asset, encode it with a transform, and stream the result through a streaming locator. Every sample in this repo runs these steps; [sdk-azure-resource-manager-demo/VodProvider.cs](../../sdk-azure-resource-manager-demo/VodProvider.cs) is the easiest to read.

## 1. Upload the source

1. Create an input asset. Set `storageAccountName` to pick a storage account, or leave it out to use the account's primary storage.
2. Call `listContainerSas` on the asset to get a time-limited SAS URL for its container.
3. Upload the file to that container with any Azure Storage client.

You can skip the upload and give the job an HTTPS URL instead (`JobInputHttp`). RMS downloads the file itself, which is usually faster for large files.

## 2. Encode with a transform

A transform holds one or more outputs, each with a preset:

- **Built-in presets**, for example `AdaptiveStreaming`, which picks a bitrate ladder from the source. The [REST sample](../../rest-api-demo/src/actions/transforms.js) uses it.
- **Custom presets** (`StandardEncoderPreset`), where you set codecs, layers and file names. The .NET and Node samples define three H.264 layers (720p, 540p, 360p), 128 kbps AAC audio and JPG thumbnails:

```csharp
new StandardEncoderPreset(
    codecs: new MediaCodecBase[]
    {
        new AacAudio { Channels = 2, SamplingRate = 48000, Bitrate = 128000, Profile = AacAudioProfile.AacLc },
        new H264Video
        {
            KeyFrameInterval = TimeSpan.FromSeconds(2),
            Layers =
            {
                new H264Layer(bitrate: 3600000) { Width = "1280", Height = "720", Label = "HD-3600kbps" },
                new H264Layer(bitrate: 1600000) { Width = "960", Height = "540", Label = "SD-1600kbps" },
                new H264Layer(bitrate: 600000) { Width = "640", Height = "360", Label = "SD-600kbps" },
            },
        },
        new JpgImage(start: "25%") { Step = "25%", Range = "80%", Layers = { new JpgLayer { Width = "50%", Height = "50%" } } },
    },
    formats: new MediaFormatBase[]
    {
        new Mp4Format(filenamePattern: "Video-{Basename}-{Label}-{Bitrate}{Extension}"),
        new JpgFormat(filenamePattern: "Thumbnail-{Basename}-{Label}-{Index}{Extension}"),
    })
```

RMS accepts the input formats AMS accepted. The standard output is H.264 video and AAC audio in MP4. If you need an input format that RMS rejects, tell [Ravnur Support](mailto:support@ravnur.com).

Create a job on the transform with your input and an output asset. Watch it with [Event Grid notifications](events-and-webhooks.md) or by polling the job. A job may wait in the `Queued` state for a few minutes while an encoding node starts.

## 3. Stream the result

1. Create a streaming locator on the output asset with a streaming policy such as `Predefined_ClearStreamingOnly` or `Predefined_DownloadAndClearStreaming`.
2. Call `listPaths` on the locator.
3. Read the host name of the `default` streaming endpoint and join it with each path:

```text
https://{streaming host name}/{locator ID}/{file}.ism/manifest(format=m3u8-cmaf)   HLS
https://{streaming host name}/{locator ID}/{file}.ism/manifest(format=mpd-time-cmaf) DASH
```

To encrypt the stream, see [Content protection](content-protection.md). To serve it from your own domain or CDN, see [Streaming endpoints, domains and CDN](cdn-and-domains.md).

## Players

RMS streams are standard HLS and MPEG-DASH. Tested players:

- [RavPlayer](https://ravplayer.ravnur.com), Ravnur's free HTML5 player, including AES-128 and DRM ([source](https://github.com/Ravnur-Inc/ravplayer))
- [hls.js](https://hlsjs.video-dev.org/demo/)
- [Shaka Player](https://shaka-player-demo.appspot.com/)
- [dash.js](https://reference.dashif.org/dash.js/latest/samples/dash-if-reference-player/index.html)
- Native players on Safari, iOS and Android
