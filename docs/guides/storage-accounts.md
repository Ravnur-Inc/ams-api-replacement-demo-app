# Storage accounts

RMS keeps your media in Azure Storage accounts that you own. An RMS account can use several storage accounts; one of them is primary and receives new assets and live recordings unless a request names another. RMS reaches storage through its user-assigned managed identity, so no storage keys are stored or shared.

## Connect a storage account

The storage account should be in the same Azure region as your RMS deployment, to avoid cross-region traffic charges and latency.

### 1. Find the RMS managed identity

1. In the Azure portal, open the managed resource group of your RMS deployment.
2. Open the **Managed Identity** resource. Its name follows the pattern `id-rms-<unique suffix>`.
3. Copy the name.

![Managed identity in the RMS resource group](../img/managed-identityv2.png)

On Ravnur-hosted SaaS, ask [Ravnur Support](mailto:support@ravnur.com) for the identity to grant access to.

### 2. Grant it access to the storage account

1. Open the storage account and go to **Access control (IAM)**.
2. Add a role assignment: role **Storage Blob Data Contributor**, assigned to the managed identity from step 1.

See [Assign Azure roles using the Azure portal](https://learn.microsoft.com/azure/role-based-access-control/role-assignments-portal) for the detailed steps.

![Role assignment for the RMS managed identity](../img/iamv2.png)

### 3. Register it in RMS

1. Sign in to the [RMS Console](https://apps.ravnur.com) and open your account.
2. Add a storage account, entering the storage account's name.
3. To make it the default, set it as **Primary**. The change can take up to 10 minutes to reach every service.

![Adding a storage account in the RMS Console](../img/storage-add.png)

## Choose a storage account per request

- **API:** set `storageAccountName` when you create an asset. Leave it out to use the primary account.
- **RMS Console:** pick the storage account when you upload a file or create a job.
- **Live recordings:** the recording asset follows the same rule, so set `storageAccountName` on it, or rely on the primary account.

## Existing AMS storage

Storage accounts that held Azure Media Services assets can be registered as they are. RMS reads the AMS output layout, so encoded AMS assets can be streamed again without re-encoding. See [Coming from AMS](../coming-from-ams.md).
