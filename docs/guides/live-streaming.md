# Live streaming

RMS has two live streaming APIs. **Use the v2 live streaming API for all new work.** It is live now, offers more features than v1 and is simpler to use, and all future live streaming development happens there. The v1 live API stays available for existing integrations.

## v2 live streaming API

v2 is a modern REST API built for live streaming, separate from the Azure Media Services shape. It lives on your RMS API endpoint under:

```text
/api/v2/account/{accountName}/live
```

It uses the same API keys and access tokens as the rest of RMS. What v2 gives you:

- **One stream, any protocol.** A stream accepts RTMP, RTMPS or SRT with the same stream key, so you don't choose a protocol when you create it.
- **Lifecycle actions on the stream:** `start`, `stop`, `force-stop`, `reset` and `reset-stream-key`. Actions return an operation you can poll.
- **Standard and low-latency HLS.**
- **Live captions** in the spoken language, plus translations into other languages, each as its own caption track.
- **DVR**, so viewers can seek back during the event.
- **Encoder drop handling:** viewers see a slate instead of an error, and the stream waits for the encoder to reconnect.
- **Recordings** saved as regular RMS assets, playable on demand through the same URL after the event ends.
- **AES-128 protection** with viewer tokens.

For the v2 API reference and samples, contact [Ravnur Support](mailto:support@ravnur.com).

## v1 live API

The v1 live API follows the Azure Media Services live events model: create a live event, add a live output that records to an asset, create a streaming locator, start the event, then point your encoder at the ingest URL. The [rms-live-demo-app](../../rms-live-demo-app) (.NET) and the [rest-api-demo](../../rest-api-demo) live page (plain REST) show the full flow.

| Option | Values |
| --- | --- |
| Ingest | RTMP, SRT, RTSP (pull or push) |
| Encoding | Passthrough, or adaptive bitrate (`Standard` 720p or `Premium1080P` 1080p) |
| Captions | WebVTT live captions, for passthrough RTMP or SRT events without low latency |
| Recording | Live output to an asset; the same playback URLs serve the recording after the event stops |

Things to know:

- **Start time.** Starting an event can take up to about five minutes when no live node is running yet, and longer with captions. Start and stop are long-running operations: the Azure SDKs wait for them with `WaitUntil.Completed`; with plain REST, poll the operation as the [REST sample](../../rest-api-demo/README.md#long-running-operations) does.
- **Ingest URL and key.** Read them from the live event's `input` after it starts: `input.endpoints[0].url` and `input.accessToken`.
- **SRT.** The Azure SDK has no SRT fields, so RMS returns the SRT settings in the live event's tags: `IngestOptions.SrtStreamId`, `IngestOptions.SrtPassphrase`, `IngestOptions.SrtLatency` and `IngestOptions.SrtMaxBW`. Build the caller URL as `{ingest endpoint}?streamid={SrtStreamId}&passphrase={SrtPassphrase}&mode=caller&latency={SrtLatency}&pbkeylen=16&encrypt=1&maxbw={SrtMaxBW}`.
- **Captions.** Add a transcription with the language code (for example `en-US`) when you create the live event. Changing it later requires updating the stopped event.
- **Storage.** Recordings go to the account's primary storage account, or to the storage account set on the recording asset. See [Storage accounts](storage-accounts.md).
