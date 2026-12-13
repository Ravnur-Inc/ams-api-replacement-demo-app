# Concepts and architecture

RMS organizes media into accounts, assets, transforms, jobs and streaming locators, the same model as the Azure Media Services v3 API. This page explains each one and how RMS runs on Azure.

## Core objects

| Object | What it is |
| --- | --- |
| Account | A media services account. It owns all the objects below, has its own API keys and is tied to one or more storage accounts. An ISV typically creates one account per end customer. |
| Asset | A blob container holding media files: an uploaded source, encoded MP4s, thumbnails, captions or a live recording. |
| Transform | A reusable recipe for processing media, such as an encoding ladder or a Video Indexer analysis. |
| Job | One run of a transform: it takes an input asset or an HTTPS URL and writes to one or more output assets. |
| Streaming locator | Makes an asset playable. It produces the HLS and DASH paths, and can carry an encryption scheme. |
| Streaming policy and content key policy | Decide which protocols and encryption a locator uses, and who may get the decryption key. |
| Streaming endpoint | The host name that streaming URLs use. Each account has one, named `default`. |
| Live event | Receives a live feed from an encoder and makes it playable. A live output records it to an asset. |
| Account filter and asset filter | Trim a stream or limit its tracks and bitrates at playback time. |

A typical VOD flow: create an input asset, upload a file, submit a job with a transform, create a streaming locator on the output asset, and build the playback URL from the streaming endpoint host name and the locator's paths.

## Architecture

The managed application deploys into a dedicated resource group in your Azure subscription. Your media stays in your storage accounts, outside that resource group.

![RMS reference architecture](img/rms-architecture-0624.png)

- **Azure Front Door** receives API and streaming traffic, terminates TLS, applies WAF rules and can cache video.
- **Azure Kubernetes Service (AKS)** runs the API, the streaming origin, encoding and live streaming. A system node pool runs the services; a separate encoding node pool scales out with the job queue.
- **Azure SQL Database** stores metadata: accounts, assets, transforms, jobs and locators. Production deployments add a failover database.
- **Azure Service Bus** queues work between services.
- **Azure Storage** holds your media. You can connect existing storage accounts.
- **Event Grid topic** publishes job events to your subscribers.
- **Key Vault**, **Application Insights** and **Log Analytics** hold secrets, telemetry and logs.

## Azure resources in the managed resource group

| Resource | Purpose |
| --- | --- |
| Azure Front Door | Global entry point for the API and streaming, with TLS, WAF and optional caching |
| Azure Kubernetes Service | Runs all RMS services; its node resource group holds the node pools, load balancer and public IPs |
| Azure SQL server and databases | Metadata storage, with a failover database in production |
| Service Bus namespace | Messaging between services |
| Event Grid topic | Job events for your subscriptions |
| Key Vault | Secrets, keys and certificates |
| Application Insights and Log Analytics workspace | Telemetry and logs |
| User-assigned managed identity | Lets RMS reach your storage accounts and Video Indexer without stored credentials |
| Virtual network and network security groups | Network isolation for the cluster and database |
| DNS zone | Internal host names for the deployment |
| Storage account (infrastructure) | Deployment and system files; your media can live in separate storage accounts |

## Scaling

Encoding jobs wait in a queue, and the encoding node pool adds nodes up to a maximum set at deployment. Raise that maximum if you need more jobs to run at once. Streaming scales with demand, and Front Door caching or a CDN takes most viewer traffic off the origin.

## Operations

Ravnur monitors and updates every deployment. All customers move to each new release at the same time, so no deployment runs an old version. Because the managed application bills Azure resources to your subscription, Ravnur doesn't add paid Azure services to it without your agreement.
