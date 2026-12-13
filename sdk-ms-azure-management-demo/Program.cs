using Microsoft.Extensions.Configuration;
using VodCreatorApp;
using VodCreatorApp.Configuration;

public partial class Program
{
    private const string DefaultInputFile = "DefaultInput/ForBiggerBlazes.mp4";

    static async Task Main(string[] args)
    {
        try
        {
            // Usage: dotnet run [local path or URL of a video/audio file]
            // A leading "rms" argument is accepted for compatibility with older instructions.
            var arguments = args.SkipWhile(a => a.Equals("rms", StringComparison.OrdinalIgnoreCase)).ToArray();
            string inputFile = arguments.Length > 0 ? arguments[0] : DefaultInputFile;

            var builder = new ConfigurationBuilder()
                .SetBasePath(Directory.GetCurrentDirectory())
                .AddJsonFile("appsettings.json", optional: false)
                .AddUserSecrets<Program>()
                .AddEnvironmentVariables();

            IConfiguration config = builder.Build();

            var rmsOptions = config.GetSection("Ravnur").Get<RmsOptions>();

            if (rmsOptions is null)
            {
                Console.WriteLine("Ravnur section is missing from appsettings.json");
                return;
            }

            Console.WriteLine($"Creating VOD from {inputFile} with Ravnur Media Services (Microsoft.Azure.Management.Media SDK)");

            var vodProvider = new VodProvider(rmsOptions);
            await vodProvider.CreateVod(inputFile);
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex.Message);
        }
        Console.WriteLine("Press any key to exit...");
        Console.ReadKey();
    }
}
