// DOCUMENTATION: https://docs.ravnur.com/rms/api-reference/azure/assets/create-or-update-an-asset

import { log } from "../utils";

/**
 * Creates an asset
 * @param {string} assetName - The name of the asset
 * @param {string} token - Authentication token
 * @returns {Promise<Object>} The created asset
 */
export async function createAsset(assetName, token) {
  // Optional: leave VITE_STORAGE_ACCOUNT_NAME empty to use the account's primary storage account.
  const storageAccountName = import.meta.env.VITE_STORAGE_ACCOUNT_NAME || undefined;
  const apiEndpoint = import.meta.env.VITE_RAVNUR_API_ENDPOINT;
  const subscriptionId = import.meta.env.VITE_AZURE_SUBSCRIPTION_ID;
  const resourceGroupName = import.meta.env.VITE_AZURE_RESOURCE_GROUP;
  const accountName = import.meta.env.VITE_RAVNUR_MEDIA_SERVICES_ACCOUNT_NAME;
  const apiVersion = '2022-08-01';

  const url = `${apiEndpoint}subscriptions/${subscriptionId}/resourceGroups/${resourceGroupName}/providers/Microsoft.Media/mediaServices/${accountName}/assets/${assetName}?api-version=${apiVersion}`;

  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  }

  try {
    const response = await fetch(url, {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        properties: storageAccountName ? { storageAccountName } : {}
      })
    });
  
    const asset = await response.json();
    log(`Asset created: ${asset.name}`);
    return asset;
  } catch (error) {
    log(`Asset creation failed: ${error}`);
    return null;
  }
}

/**
 * Gets a time-limited SAS URL for the asset's blob container, so the browser can upload into it
 * without ever holding a storage account key.
 * @param {string} assetName - The name of the asset
 * @param {string} token - Authentication token
 * @returns {Promise<string|null>} The container URL with its SAS query string
 */
export async function listContainerSas(assetName, token) {
  const apiEndpoint = import.meta.env.VITE_RAVNUR_API_ENDPOINT;
  const subscriptionId = import.meta.env.VITE_AZURE_SUBSCRIPTION_ID;
  const resourceGroupName = import.meta.env.VITE_AZURE_RESOURCE_GROUP;
  const accountName = import.meta.env.VITE_RAVNUR_MEDIA_SERVICES_ACCOUNT_NAME;
  const apiVersion = '2022-08-01';

  const url = `${apiEndpoint}subscriptions/${subscriptionId}/resourceGroups/${resourceGroupName}/providers/Microsoft.Media/mediaServices/${accountName}/assets/${assetName}/listContainerSas?api-version=${apiVersion}`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        permissions: 'ReadWrite',
        expiryTime: new Date(Date.now() + 60 * 60 * 1000).toISOString()
      })
    });

    if (!response.ok) {
      log(`Getting an upload SAS failed: HTTP ${response.status} ${response.statusText}`);
      return null;
    }

    const result = await response.json();
    return result.assetContainerSasUrls?.[0] ?? null;
  } catch (error) {
    log(`Getting an upload SAS failed: ${error}`);
    return null;
  }
}
