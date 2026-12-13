# Captions and Video Indexer

RMS generates captions and media insights with Azure AI Video Indexer, through the `AudioAnalyzerPreset` transform you know from Azure Media Services. Video Indexer runs in your own Azure account, so you choose how much analysis to pay for, and AI features stay off until you connect it.

## What you get

- **Captions** as WebVTT, in the language you set or detected automatically.
- **All Video Indexer insights** returned through the RMS API, such as the transcript, keywords and topics, depending on the analysis level you choose.
- **Your choice of analysis level.** For example, an audio-only basic analysis is the lowest-cost way to get captions.

For live captions on live events, see [Live streaming](live-streaming.md).

## Connect Video Indexer

### 1. Create a Video Indexer account

Create an Azure AI Video Indexer account in your subscription. Keep the account, its storage account and its managed identity **outside** the RMS managed resource group; inside it they run into access issues.

### 2. Give RMS access

1. Find the RMS managed identity (`id-rms-<unique suffix>`) in the RMS managed resource group, as in [Storage accounts](storage-accounts.md#1-find-the-rms-managed-identity).
2. Open your Video Indexer account and go to **Access control (IAM)** > **Add role assignment**.
3. On the **Privileged administrator roles** tab, choose **Contributor**.
4. Assign it to **Managed identity** > **User-assigned managed identity** > the RMS identity, then **Review + assign**.

![Role assignment for Video Indexer](../img/vi-role-assignment-2.png)

### 3. Register it with RMS

Email [Ravnur Support](mailto:support@ravnur.com) the Video Indexer account name, its resource group and subscription ID.

![Video Indexer account details](../img/vi-creds.png)

Once Ravnur confirms, run jobs with a transform that uses `AudioAnalyzerPreset` and read the results from the output asset.
