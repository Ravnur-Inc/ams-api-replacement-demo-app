# Getting started with RMS

You need an RMS account and five connection values. This page shows where to get both and how to make your first API call.

## 1. Get access

- **Try it in Ravnur's test environment.** Email [info@ravnur.com](mailto:info@ravnur.com). Ravnur creates an account for you and sends the connection values.
- **Run a proof of concept in your own Azure tenant.** Ravnur deploys the RMS managed application into a resource group in your subscription. You need Owner or Contributor rights on that subscription.
- **Buy from the Azure Marketplace.** Contact Ravnur, who will set up the offer for your subscription.

## 2. Find your connection values

1. Sign in to the RMS Console at [apps.ravnur.com](https://apps.ravnur.com).
2. Pick your RMS account.
3. Open the **API Credentials** tab and copy the values as JSON.

![API Credentials tab in the RMS Console](img/console-cred2.png)

| Value | Used for |
| --- | --- |
| Subscription ID | Part of every API path, and sent when you request a token |
| Resource group name | Part of every API path |
| Account name | Part of every API path |
| API endpoint | Base URL of the RMS API |
| API key | Exchanged for a short-lived access token |

Keep the API key secret. Store it in a secret store, environment variable or .NET user secrets, never in source control or in browser code. To create or rotate keys, see [API key management](https://docs.ravnur.com/hc/en-us/articles/18429515005330-RMS-Console-API-Key-Management) in the Knowledge Base.

## 3. Get an access token

RMS does not use Microsoft Entra ID. You swap your API key for a JWT by posting to `/auth/token` on your API endpoint:

```http
POST {API endpoint}/auth/token
Content-Type: application/json

{ "subscriptionId": "<subscription ID>", "apiKey": "<API key>" }
```

The response body is the token. Send it as `Authorization: Bearer <token>` on every call, and request a new one before its `exp` claim passes.

With the Azure SDKs you don't call this yourself: the samples include a small credential class that does it (`RmsApiKeyCredentials` in [C#](../sdk-azure-resource-manager-demo/RmsApiKeyCredentials.cs), [Node.js](../node-js-demo/RmsApiKeyCredentials.js) and [Python](../jobs-completion-notifier/RmsApiKeyCredentials.py)). Copy it into your project.

## 4. Make your first call

List the assets in your account:

```http
GET {API endpoint}/subscriptions/{subscription ID}/resourceGroups/{resource group}/providers/Microsoft.Media/mediaServices/{account name}/assets?api-version=2022-08-01
Authorization: Bearer <token>
```

Or connect the Azure SDK for .NET:

```csharp
var armClient = new ArmClient(
    new RmsApiKeyCredentials(new Uri(apiEndpoint), subscriptionId, apiKey),
    subscriptionId,
    new ArmClientOptions { Environment = new ArmEnvironment(new Uri(apiEndpoint), "rms") });

var account = armClient.GetMediaServicesAccountResource(
    MediaServicesAccountResource.CreateResourceIdentifier(subscriptionId, resourceGroupName, accountName));
```

## 5. Run a sample

Follow the [quick start](../README.md#quick-start-encode-and-stream-your-first-video) to upload, encode and stream a video in a few minutes.

## Next steps

- [Concepts and architecture](concepts.md)
- [Encoding and video on demand](guides/encoding-and-vod.md)
- [Live streaming](guides/live-streaming.md)
