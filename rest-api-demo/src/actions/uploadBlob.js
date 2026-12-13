import { ensureHeader, log, buildHeaders } from "../utils.js";
import { listContainerSas } from "./assets.js";

let abortController = null;

/**
 * Uploads a file into an asset's container.
 * RMS issues a time-limited SAS URL for the container (listContainerSas), so no storage account key
 * is needed in the browser.
 * @param {File} file - The file to upload
 * @param {string} assetName - The name of the asset
 * @param {string} token - Authentication token
 * @returns {Promise<void>}
 */
export async function uploadBlob(file, assetName, token) {
  const containerSasUrl = await listContainerSas(assetName, token);
  if (!containerSasUrl) {
    log("Upload skipped: RMS did not return a container SAS URL");
    return;
  }

  // Insert the blob name between the container path and the SAS query string.
  const urlObj = new URL(containerSasUrl);
  urlObj.pathname = `${urlObj.pathname.replace(/\/$/, "")}/${encodeURIComponent(file.name)}`;

  try {
    const headers = buildHeaders(file);
    await upload(urlObj, file, headers);
    log("Upload completed");
  } catch (err) {
    log(`Error: ${err && err.message ? err.message : err}`);
  }
}

/**
 * Uploads a blob to the storage account
 * @param {URL} urlObj - The URL object for the blob
 * @param {File} file - The file to upload
 * @param {Object} headers - The headers for the upload
 * @returns {Promise<void>}
 */
export async function upload(urlObj, file, headers) {
  log('Uploading blob...');
  ensureHeader(headers, "x-ms-blob-type", "BlockBlob");
  ensureHeader(
    headers,
    "Content-Type",
    file.type || "application/octet-stream"
  );

  // Use XMLHttpRequest for progress during upload
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", urlObj.href, true);
    headers.forEach((v, k) => {
      try {
        xhr.setRequestHeader(k, v);
      } catch {
        /* ignore */
      }
    });

    xhr.upload.onprogress = (evt) => {
      if (evt.lengthComputable) {
        const pct = Math.floor((evt.loaded / evt.total) * 100);
        progressBar.value = pct;
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        progressBar.value = 100;
        resolve();
      } else {
        reject(new Error(`PUT failed: ${xhr.status}`));
      }
    };

    xhr.onerror = () => reject(new Error("Network error during PUT"));
    xhr.onabort = () => reject(new Error("Upload cancelled"));

    // Support cancellation
    abortController = { abort: () => xhr.abort() };
    xhr.send(file);
  });
}