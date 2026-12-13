# Event Grid notifications

RMS publishes an event to Azure Event Grid every time a job or job output changes state. Subscribe a webhook, Azure Function, Logic App, Storage queue or Service Bus queue to react when encoding finishes, instead of polling.

## Subscribe

1. In the Azure portal, open your RMS managed resource group.
2. Open the **Event Grid Topic** resource. Its name follows the pattern `eg-topic-<unique suffix>`.
3. Select **+ Event Subscription**, choose the event types and your endpoint, and select **Create**.

![Event Grid topic in the RMS resource group](../img/event-grid-topic.png)

For endpoint options, see [Subscribe to a custom topic](https://learn.microsoft.com/azure/event-grid/custom-event-quickstart-portal#subscribe-to-custom-topic). On Ravnur-hosted SaaS, ask [Ravnur Support](mailto:support@ravnur.com) to connect a subscription for you.

## Event types

The event types and payloads match those Azure Media Services published, so existing AMS handlers work unchanged.

| Event type | Raised when |
| --- | --- |
| `Microsoft.Media.JobStateChange` | A job changes to any state |
| `Microsoft.Media.JobScheduled` | A job is scheduled |
| `Microsoft.Media.JobProcessing` | A job starts processing |
| `Microsoft.Media.JobCanceling` | A job starts canceling |
| `Microsoft.Media.JobFinished` | A job finishes successfully |
| `Microsoft.Media.JobCanceled` | A job is canceled |
| `Microsoft.Media.JobErrored` | A job fails |
| `Microsoft.Media.JobOutputStateChange` | A job output changes to any state |
| `Microsoft.Media.JobOutputScheduled`, `JobOutputProcessing`, `JobOutputCanceling`, `JobOutputFinished`, `JobOutputCanceled`, `JobOutputErrored` | A job output reaches that state |
| `Microsoft.Media.JobOutputProgress` | A job output reports progress |

## Payload

The event subject names the transform and job. The `data` object holds the previous and new state; final-state events also list the outputs:

```json
{
  "id": "6f8b0b1c-…",
  "subject": "transforms/MyTransform/jobs/job-1234",
  "eventType": "Microsoft.Media.JobFinished",
  "eventTime": "2026-12-13T10:15:00Z",
  "dataVersion": "1.0",
  "data": {
    "previousState": "Processing",
    "state": "Finished",
    "outputs": [
      {
        "@odata.type": "#Microsoft.Media.JobOutputAsset",
        "assetName": "output-asset-1234",
        "label": "",
        "progress": 100,
        "state": "Finished",
        "error": null
      }
    ]
  }
}
```

## Samples

- [event-grid-sample](../../event-grid-sample/webjobs-storage-queue): reads events from a Storage queue subscription.
- [jobs-completion-notifier](../../jobs-completion-notifier): re-sends completion events for a list of jobs, for example after a subscriber was offline.
