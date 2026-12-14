# VOD sample for Node.js

This app uploads a video to RMS, encodes it, and prints streaming URLs, using the `@azure/arm-mediaservices` SDK. It creates a transform (three video layers, one audio track, thumbnails), uploads and encodes your file, and makes a clear HLS/DASH streaming locator plus an AES-128 encrypted one with its playback token.

## Requirements

- Node.js 18 or later
- RMS connection values: see [Get access and an API key](https://docs.ravnur.com/rms/get-started/get-access-and-an-api-key)

## Run it

1. Clone the repo, open this folder and install dependencies:

   ```console
   git clone https://github.com/Ravnur-Inc/ravnur-media-services-samples.git
   cd ravnur-media-services-samples/node-js-demo
   npm install
   ```

2. Copy `.env.example` to `.env` and fill it in:

   ```text
   SUBSCRIPTION_ID=<subscription ID>
   RESOURCE_GROUP_NAME=<resource group name>
   MEDIA_SERVICES_ACCOUNT_NAME=<account name>
   API_ENDPOINT=<API endpoint>
   API_KEY=<API key>
   ```

3. Run it. Without arguments it encodes `input/sample.mp4`:

   ```console
   npm start
   node app.js <local path or URL of a video or audio file>
   ```

The output looks like this:

![Sample output](console-output.png)

A job can wait in the `Queued` state for a few minutes while an encoding node starts.

Play the HLS URL in [RavPlayer](https://ravplayer.ravnur.com) or the [hls.js demo](https://hlsjs.video-dev.org/demo/), and the DASH URL in the [dash.js reference player](https://reference.dashif.org/dash.js/latest/samples/dash-if-reference-player/index.html).

## Code to look at

- [RmsApiKeyCredentials.js](RmsApiKeyCredentials.js): exchanges your API key for a token. Copy it into your project.
- [VodProvider.js](VodProvider.js): every API call.
- [transform-data.json](transform-data.json): the encoding settings. Change them to try your own.

Connecting the SDK to RMS:

```javascript
const { AzureMediaServices } = require('@azure/arm-mediaservices');
const RmsApiKeyCredentials = require('./RmsApiKeyCredentials');

const credentials = new RmsApiKeyCredentials(apiEndpoint, subscriptionId, apiKey);
const client = new AzureMediaServices(credentials, subscriptionId, { endpoint: apiEndpoint });
```

## Related docs

- [Use your Azure SDK code with RMS](https://docs.ravnur.com/rms/get-started/use-your-azure-sdk-code)
- [Encode a video with a transform and a job](https://docs.ravnur.com/rms/guides/encode/encode-a-video-with-a-transform-and-a-job)
- [Encrypt video with AES-128](https://docs.ravnur.com/rms/guides/protect/encrypt-video-with-aes-128)
- [Play streams with Ravnur Player](https://docs.ravnur.com/rms/guides/publish/play-streams-with-ravnur-player)
