# Event Grid sample: read RMS job events from a Storage queue

This console app uses the Azure WebJobs SDK to read RMS job events that an Event Grid subscription delivers to an Azure Storage queue, and prints them. It is one way to consume RMS events; webhooks, Azure Functions and Service Bus work too. See [React to job events with Event Grid](https://docs.ravnur.com/rms/guides/automate/react-to-job-events-with-event-grid).

> [!WARNING]
> The app removes every message it reads from the queue. Point it at a queue used only for this test.

## Requirements

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- An Azure Storage queue with an Event Grid subscription on your RMS Event Grid topic. Choose **Storage Queues** as the endpoint type; this app does not read Service Bus.

## Run it

Set two environment variables:

- `AzureWebJobsStorage`: the connection string of the storage account that holds the queue
- `JobMonitoringQueueName`: the queue name

Then run:

```console
dotnet run
```

To watch one job only:

```console
dotnet run <transform name> <job name>
```

Events appear as they arrive:

![Sample output](example.png)

Press any key to stop.

## Links

- [React to job events with Event Grid](https://docs.ravnur.com/rms/guides/automate/react-to-job-events-with-event-grid)
- [Event Grid event types](https://docs.ravnur.com/rms/api-reference/basics/event-grid-event-types)
- [Subscribe to an Event Grid topic](https://learn.microsoft.com/azure/event-grid/custom-event-quickstart-portal#subscribe-to-custom-topic)
- [Get started with the Azure WebJobs SDK](https://learn.microsoft.com/azure/app-service/webjobs-sdk-get-started)
