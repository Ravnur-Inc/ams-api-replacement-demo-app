# Streaming endpoints, domains and CDN

Every RMS deployment streams through Azure Front Door, which can also cache your video, so most customers need no other CDN. You can add your own domain, or put a third-party CDN in front of RMS.

## The two RMS streaming hosts

You'll find both in the RMS Console, under your account's **Streaming Endpoints** settings.

![Streaming endpoint settings in the RMS Console](../img/consolehostname1.png)

| Host | Format | Use it |
| --- | --- | --- |
| Front Door endpoint | `fd-{unique string}.{subdomain}.azurefd.net` | Yes. This is the default streaming host name, and where your custom domain points. |
| Streaming origin | `i-rms.{RMS DNS zone}` | Only as the origin for a third-party CDN. Not for viewers. |

The streaming origin is the load balancer in front of the streaming servers. By default it only accepts traffic from Azure Front Door.

## Option 1: Front Door caching (recommended)

Ravnur can turn on caching in your RMS Front Door. It is the cheapest way to add a CDN, keeps the origin closed to the internet, and needs no work on your side. Ask [Ravnur Support](mailto:support@ravnur.com).

Default cache lifetimes are 100 days for streaming content and 6 days for downloads. Ravnur can change them; downloads can't be cached for more than 7 days. The streaming server sets cache headers per response, so don't force "always cache" rules in a CDN.

## Option 2: Your own domain on Front Door

1. Create a CNAME record from your domain (for example `video.example.com`) to the Front Door endpoint.
2. Email [Ravnur Support](mailto:support@ravnur.com) your domain name and RMS resource group. Ravnur adds it to Front Door with a managed certificate.
3. [Update the streaming endpoint host name](#update-the-streaming-endpoint-host-name) to your domain.

## Option 3: A third-party CDN

Akamai, Fastly or another CDN can sit in front of RMS:

1. Ask [Ravnur Support](mailto:support@ravnur.com) to allow your CDN to reach the streaming origin.
2. Set the CDN's origin to the streaming origin host, `i-rms.{RMS DNS zone}`. Don't use the Front Door endpoint as the origin: Microsoft advises against [putting another CDN in front of Front Door](https://learn.microsoft.com/azure/frontdoor/front-door-faq#can-i-deploy-another-cdn-from-an-external-vendor-behind-or-in-front-of-front-door).
3. Turn on the CDN's **ignore query string** caching option. No other settings are needed.
4. [Update the streaming endpoint host name](#update-the-streaming-endpoint-host-name) to your CDN domain.

Azure CDN Standard from Microsoft (classic) is no longer an option: Microsoft has stopped new profiles and domains and [retires it on 30 September 2027](https://learn.microsoft.com/azure/cdn/classic-cdn-retirement-faq). Use Front Door caching instead.

To find your RMS DNS zone, open the RMS resource group in the Azure portal and filter by type **DNS zone**. There is usually one.

## Update the streaming endpoint host name

Most applications build streaming URLs from the host name that the RMS API returns for the `default` streaming endpoint. After you change domains, update it so new URLs use the new host:

1. In the [RMS Console](https://apps.ravnur.com), open your account's **Streaming Endpoints** settings.
2. Change **Host Name** and select **Save**.

![Changing the streaming endpoint host name](../img/consolehostname4.png)

If your application stores full streaming URLs, or keeps the streaming domain in its own configuration, update those too. URLs already handed out keep the old host.
