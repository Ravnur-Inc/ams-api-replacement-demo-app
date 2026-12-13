# Accounts per customer (ISVs)

Software vendors can create a separate RMS account for each of their customers through the API. Each account has its own API keys and assets and can use its own storage account, so one customer's media and credentials stay apart from another's. This page shows the steps with the Azure SDK for .NET.

## Prerequisites

By default, accounts are created in the [RMS Console](https://docs.ravnur.com/hc/en-us/articles/24542769095698-RMS-Console-Start-Guide). Ask [Ravnur Support](mailto:support@ravnur.com) to turn on account creation through the API for your deployment.

## Step 1: Authorization

Before creating new accounts, you must authenticate with an existing account. Every environment has at least one **default** account that can be used for this purpose.

```csharp
ArmClient armClient = new ArmClient(
   new RmsApiKeyCredentials(
       authorityUri: new Uri(_rmsOptions.ApiEndpoint),
       subscriptionId: _rmsOptions.SubscriptionId
                       ?? throw new Exception("RMS SubscriptionId is missing"),
       apiKey: _rmsOptions.ApiKey),
   _rmsOptions.SubscriptionId,
   new ArmClientOptions
   {
       Environment = new ArmEnvironment(new Uri(_rmsOptions.ApiEndpoint), "prod"),
   });

var sub = armClient.GetDefaultSubscription();
var resourceGroup = sub.GetResourceGroup(_rmsOptions.ResourceGroupName).Value;
```

## Step 2: Creating a New Media Services Account

```csharp
var createResponse = resourceGroup.GetMediaServicesAccounts()
   .CreateOrUpdateAsync(
       waitUntil: WaitUntil.Completed,
       accountName: "newAccount",
       data: new MediaServicesAccountData(AzureLocation.WestEurope)
       {
           StorageAccounts =
           {
               // Provide the resource identifier of an existing storage account.
               // RMS accesses it through managed identity—no extra attachment steps required.
               new MediaServicesStorageAccount(MediaServicesStorageAccountType.Primary)
               {
                   Id = new ResourceIdentifier("storage_name")
               },
           },
           Location = AzureLocation.WestEurope
       })
   .GetAwaiter().GetResult();
```

### Key Points:
- `AzureLocation`: Can be any valid Azure location
- `storage_name`: replace with the name of your storage account
- The RMS managed identity needs the **Storage Blob Data Contributor** role on that storage account. See steps 1 and 2 of [Storage accounts](storage-accounts.md#connect-a-storage-account).

## Step 3: Retrieving the API Key (Critical Step)

**Save the key now.** The API returns it only in this response.

```csharp
var accountApiKey = createResponse.Value.Data.Tags["DefaultApiKey"];
```

- Store this key in your secret store right away. It can't be read again through the API.
- To issue another key later, use the [RMS Console](https://docs.ravnur.com/hc/en-us/articles/18429515005330-RMS-Console-API-Key-Management)
- Each API key works only with its own account.

## Step 4: Connecting to the New Account

Create a new `new ArmClient` using the retrieved API key. It will be necessary to work with the newly created account:

```csharp
ArmClient accountClient = new ArmClient(
   new RmsApiKeyCredentials(
       authorityUri: new Uri(_rmsOptions.ApiEndpoint),
       subscriptionId: _rmsOptions.SubscriptionId
                       ?? throw new Exception("RMS SubscriptionId is missing"),
       apiKey: accountApiKey),
   _rmsOptions.SubscriptionId,
   new ArmClientOptions
   {
       Environment = new ArmEnvironment(new Uri(_rmsOptions.ApiEndpoint), "prod"),
   });

var accountSub = accountClient.GetDefaultSubscription();
var accountRg  = accountSub.GetResourceGroup(_rmsOptions.ResourceGroupName).Value;

```

## Step 5: Managing the New Account

Generate a reference to the new account for further management operations:

```csharp
var account  = accountRg.GetMediaServicesAccount(createResponse.Value.Data.Name).Value;
```

## Step 6: Using RMS Functionality

Once you have the account reference, you can perform  RMS operations:

### Creating Assets
```csharp
account.GetMediaAssets().CreateOrUpdateAsync(
    waitUntil: WaitUntil.Completed,
    assetName: "welcome-video",
    data: new MediaAssetData())
    .GetAwaiter().GetResult();
```

### Deleting Account
```csharp
account.DeleteAsync(WaitUntil.Completed).GetAwaiter().GetResult();
```

## Notes

- The code is a minimal example. Add error handling and retries, and keep API keys in a secret store.

## Summary

1. **Authorization**: Use existing account credentials to create `armClient`
2. **Account Creation**: Create a new account using `armClient`
3. **Key Retrieval**: Get the new account's API key (one-time only!)
4. **New Connection**: Create `new ArmClient` with the new key
5. **Account Management**: Use `new ArmClient` for all operations on the new account

## How keys are scoped

- A key grants access only to its own account.
- The one exception: with API account creation turned on, a key can create new accounts.
