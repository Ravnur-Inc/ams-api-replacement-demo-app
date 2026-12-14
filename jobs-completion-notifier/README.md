# Jobs completion notifier

This Python script reads a list of RMS jobs from a CSV file, checks each job's state through the RMS API, and sends a completion event for every finished, canceled or failed job to an Azure Event Grid topic or a Service Bus queue. The events use the same format as RMS Event Grid job events.

Use it to replay notifications your system missed, for example after an event subscriber was down.

## Requirements

- Python 3.11 or later
- RMS connection values: see [Get access and an API key](https://docs.ravnur.com/rms/get-started/get-access-and-an-api-key)
- Either an Event Grid topic with its access key, or a Service Bus queue that your Azure sign-in can send to (the script uses `DefaultAzureCredential`, so sign in with `az login` first)

## Set up

```bash
git clone https://github.com/Ravnur-Inc/ravnur-media-services-samples.git
cd ravnur-media-services-samples/jobs-completion-notifier
pip install -r requirements.txt
cp .env.example .env
```

Fill in `.env`:

| Variable | Required | Value |
| --- | --- | --- |
| `AZURE_SUBSCRIPTION_ID` | Yes | RMS subscription ID |
| `AZURE_RESOURCE_GROUP` | Yes | RMS resource group name |
| `RAVNUR_MEDIA_SERVICES_ACCOUNT_NAME` | Yes | RMS account name |
| `RAVNUR_API_ENDPOINT` | Yes | RMS API endpoint |
| `RAVNUR_API_KEY` | Yes | RMS API key |
| `USE_EVENT_GRID` | No | `true` for Event Grid, `false` (default) for Service Bus |
| `EVENT_GRID_ENDPOINT`, `EVENT_GRID_KEY` | With Event Grid | Topic endpoint and access key |
| `SERVICE_BUS_NAMESPACE`, `SERVICE_BUS_QUEUE_NAME` | With Service Bus | For example `my-namespace.servicebus.windows.net` and the queue name |

## Run it

List the jobs in a CSV file with a header row:

```csv
Transform,Job
Encode1080,job-123456-encode
AudioAnalysis,job-234567-audio
```

Then run:

```bash
python notify.py              # reads jobs.csv
python notify.py my-jobs.csv  # reads another file
```

## Related docs

- [Event Grid event types](https://docs.ravnur.com/rms/api-reference/basics/event-grid-event-types)
- [React to job events with Event Grid](https://docs.ravnur.com/rms/guides/automate/react-to-job-events-with-event-grid)
