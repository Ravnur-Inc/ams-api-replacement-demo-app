// Exchanges an RMS API key for a JWT and hands it to the Azure SDK.
// Implements the TokenCredential shape used by @azure/arm-mediaservices.
// Requires Node.js 18 or later (built-in fetch).

class RmsApiKeyCredentials {
  constructor(apiEndpoint, subscriptionId, apiKey) {
    this.authorityUri = new URL('/auth/token', apiEndpoint).toString();
    this.subscriptionId = subscriptionId;
    this.apiKey = apiKey;
  }

  async getToken() {
    const authResponse = await fetch(this.authorityUri, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subscriptionId: this.subscriptionId, apiKey: this.apiKey }),
    });

    if (!authResponse.ok) {
      const responseText = await authResponse.text();
      throw new Error(`Failed to retrieve access token: ${authResponse.status} ${authResponse.statusText}, ${responseText}`);
    }

    const token = (await authResponse.text()).trim();

    // The token is a JWT; its payload carries the expiry ("exp", seconds since the epoch).
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString('utf8'));

    return {
      token,
      expiresOnTimestamp: payload.exp * 1000,
    };
  }
}

module.exports = RmsApiKeyCredentials;
