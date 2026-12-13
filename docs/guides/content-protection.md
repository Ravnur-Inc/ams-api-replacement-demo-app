# Content protection: AES-128 and DRM

RMS protects streams in two ways: AES-128 envelope encryption, built in, and multi-DRM (Widevine, PlayReady and FairPlay) through EZDRM. Both use content key policies and streaming policies, as in Azure Media Services.

## AES-128 encryption

1. Create a content key policy with a `ContentKeyPolicyClearKeyConfiguration` option and a JWT token restriction (issuer, audience and a symmetric signing key).
2. Create a streaming locator on the asset with the `Predefined_ClearKey` streaming policy and your content key policy.
3. Issue each viewer a JWT signed with the policy's key, carrying the issuer, audience and the `urn:microsoft:azure:mediaservices:contentkeyidentifier` claim set to the locator's content key ID.
4. The player sends the token when it requests the key.

All the VOD samples do this and print a playback token. See `CreateAES128StreamingLocatorAsync` and `GetOrCreateContentKeyPolicyAsync` in [VodProvider.cs](../../sdk-azure-resource-manager-demo/VodProvider.cs).

[RavPlayer](https://ravplayer.ravnur.com) accepts the token directly. Safari and iOS players can't attach a token to key requests, so for them run Ravnur's [HLS proxy for AES-encrypted streams](https://github.com/Ravnur-Inc/hls-proxy-aes-service), which writes the token into the playlists.

## DRM

RMS packages streams with common encryption and uses [EZDRM](https://www.ezdrm.com) as the license provider. You need your own EZDRM account; EZDRM bills license fees separately.

| DRM | Typical clients | Streaming policy |
| --- | --- | --- |
| Widevine | Chrome, Firefox, Edge on Windows and macOS; Android | `Predefined_MultiDrmCencStreaming` or `Predefined_MultiDrmStreaming` |
| PlayReady | Edge on Windows; smart TVs | `Predefined_MultiDrmCencStreaming` or `Predefined_MultiDrmStreaming` |
| FairPlay | Safari on macOS and iOS | `Predefined_MultiDrmStreaming` |

Setup in short:

1. In the RMS Console, open your account and enter your EZDRM user name and password. RMS caches these for 30 minutes.
2. In EZDRM, set the authorization URL of each DRM profile to your RMS endpoint: `https://{RMS domain}/drmservice/widevine`, `/drmservice/playready` or `/drmservice/fairplay`.
3. Create a content key policy with the DRM configuration and a JWT token restriction, then a streaming locator with a multi-DRM streaming policy.
4. In the player, point the license server at EZDRM, passing the locator ID and the viewer's JWT.

One content key policy can hold all three DRM options. `Predefined_MultiDrmStreaming` works with all three; `Predefined_MultiDrmCencStreaming` works only with Widevine and PlayReady. Play DASH for Widevine and PlayReady, and HLS for FairPlay. FairPlay also needs an Apple FairPlay certificate set up in your EZDRM account.

For the full walk-through with policy JSON and player settings for each DRM, see the [Ravnur Knowledge Base](https://docs.ravnur.com/hc/en-us/categories/16039972389778-Ravnur-Media-Services-RMS).
