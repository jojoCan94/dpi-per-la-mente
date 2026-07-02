using System.Data;
using System.Text.Json;
using Microsoft.Data.SqlClient;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy => policy
        .WithOrigins("http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:5174", "http://127.0.0.1:5174")
        .AllowAnyHeader()
        .AllowAnyMethod());
});

builder.Services.AddSingleton<SqlConnectionFactory>();
builder.Services.AddSingleton<DatabaseInitializer>();
builder.Services.AddScoped<IJotformClient, MockJotformClient>();
builder.Services.AddScoped<SubmissionRepository>();
builder.Services.AddScoped<StatisticsRepository>();
builder.Services.AddScoped<JotformSyncService>();

var app = builder.Build();

app.UseCors("Frontend");

using (var scope = app.Services.CreateScope())
{
    await scope.ServiceProvider.GetRequiredService<DatabaseInitializer>().EnsureCreatedAsync();
}

app.MapGet("/health", () => Results.Ok(new
{
    status = "ok",
    service = "DPI per la mente API",
    utc = DateTimeOffset.UtcNow
}));

app.MapPost("/api/admin/sync-jotform-mock", async (JotformSyncService syncService) =>
{
    var result = await syncService.SyncMockSubmissionsAsync();
    return Results.Ok(result);
});

app.MapGet("/api/admin/submissions", async (SubmissionRepository repository, int take = 25) =>
{
    var submissions = await repository.GetRecentAsync(Math.Clamp(take, 1, 100));
    return Results.Ok(submissions);
});

app.MapGet("/api/stats/public-dashboard", async (StatisticsRepository repository) =>
{
    var dashboard = await repository.GetPublicDashboardAsync();
    return Results.Ok(dashboard);
});

app.Run();

public sealed class SqlConnectionFactory
{
    private readonly string _connectionString;

    public SqlConnectionFactory(IConfiguration configuration)
    {
        _connectionString = configuration.GetConnectionString("DpiDatabase")
            ?? throw new InvalidOperationException("Missing connection string 'DpiDatabase'.");
    }

    public SqlConnection CreateConnection() => new(_connectionString);

    public SqlConnection CreateMasterConnection()
    {
        var builder = new SqlConnectionStringBuilder(_connectionString) { InitialCatalog = "master" };
        return new SqlConnection(builder.ConnectionString);
    }

    public string DatabaseName => new SqlConnectionStringBuilder(_connectionString).InitialCatalog;
}

public sealed class DatabaseInitializer
{
    private readonly SqlConnectionFactory _connectionFactory;
    private readonly IConfiguration _configuration;

    public DatabaseInitializer(SqlConnectionFactory connectionFactory, IConfiguration configuration)
    {
        _connectionFactory = connectionFactory;
        _configuration = configuration;
    }

    public async Task EnsureCreatedAsync()
    {
        if (_configuration.GetValue("Database:AutoCreate", true))
        {
            await EnsureDatabaseExistsAsync();
        }

        await RunSchemaScriptAsync();
    }

    private async Task EnsureDatabaseExistsAsync()
    {
        await using var connection = _connectionFactory.CreateMasterConnection();
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = """
            IF DB_ID(@databaseName) IS NULL
            BEGIN
                DECLARE @sql nvarchar(max) = N'CREATE DATABASE ' + QUOTENAME(@databaseName);
                EXEC sp_executesql @sql;
            END
            """;
        command.Parameters.AddWithValue("@databaseName", _connectionFactory.DatabaseName);
        await command.ExecuteNonQueryAsync();
    }

    private async Task RunSchemaScriptAsync()
    {
        var scriptPath = Path.Combine(AppContext.BaseDirectory, "sql", "001_create_schema.sql");
        var script = await File.ReadAllTextAsync(scriptPath);
        var batches = script.Split(new[] { "\r\nGO\r\n", "\nGO\n" }, StringSplitOptions.RemoveEmptyEntries);

        await using var connection = _connectionFactory.CreateConnection();
        await connection.OpenAsync();

        foreach (var batch in batches.Select(item => item.Trim()).Where(item => item.Length > 0))
        {
            await using var command = new SqlCommand(batch, connection);
            await command.ExecuteNonQueryAsync();
        }
    }
}

public sealed record JotformSubmissionDto(
    string SubmissionId,
    string FormId,
    DateTimeOffset SubmittedAt,
    string WorkType,
    string RoleCategory,
    byte StressLevel,
    byte MentalFatigueLevel,
    byte BurnoutRiskLevel,
    byte PsychosomaticSymptomsLevel,
    bool HasRequestedContact,
    bool ConsentForStats,
    IReadOnlyDictionary<string, string> Answers);

public interface IJotformClient
{
    Task<IReadOnlyList<JotformSubmissionDto>> GetSubmissionsAsync(CancellationToken cancellationToken = default);
}

public sealed class MockJotformClient : IJotformClient
{
    private readonly IConfiguration _configuration;

    public MockJotformClient(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public Task<IReadOnlyList<JotformSubmissionDto>> GetSubmissionsAsync(CancellationToken cancellationToken = default)
    {
        var formId = _configuration["Jotform:FormId"] ?? "dpi-mock-form";
        var now = DateTimeOffset.UtcNow;
        IReadOnlyList<JotformSubmissionDto> submissions =
        [
            Create("mock-1001", formId, now.AddDays(-8), "Dipendente", "Impiegato", 8, 7, 6, 5, false),
            Create("mock-1002", formId, now.AddDays(-7), "Partita IVA", "Consulente", 6, 8, 7, 6, true),
            Create("mock-1003", formId, now.AddDays(-6), "Dipendente", "Responsabile", 4, 5, 3, 2, false),
            Create("mock-1004", formId, now.AddDays(-5), "Dipendente", "Operativo", 9, 8, 8, 7, false),
            Create("mock-1005", formId, now.AddDays(-4), "Partita IVA", "Freelance", 7, 6, 5, 4, true),
            Create("mock-1006", formId, now.AddDays(-3), "Dipendente", "Impiegato", 3, 4, 2, 3, false),
            Create("mock-1007", formId, now.AddDays(-2), "Dipendente", "Manager", 8, 9, 8, 6, true),
            Create("mock-1008", formId, now.AddDays(-1), "Partita IVA", "Professionista sanitario", 5, 6, 4, 6, false)
        ];

        return Task.FromResult(submissions);
    }

    private static JotformSubmissionDto Create(string submissionId, string formId, DateTimeOffset submittedAt, string workType, string roleCategory, byte stressLevel, byte mentalFatigueLevel, byte burnoutRiskLevel, byte psychosomaticSymptomsLevel, bool hasRequestedContact)
    {
        var answers = new Dictionary<string, string>
        {
            ["work_type"] = workType,
            ["role_category"] = roleCategory,
            ["stress_level"] = stressLevel.ToString(),
            ["mental_fatigue_level"] = mentalFatigueLevel.ToString(),
            ["burnout_risk_level"] = burnoutRiskLevel.ToString(),
            ["psychosomatic_symptoms_level"] = psychosomaticSymptomsLevel.ToString(),
            ["has_requested_contact"] = hasRequestedContact ? "true" : "false",
            ["consent_for_stats"] = "true"
        };

        return new JotformSubmissionDto(submissionId, formId, submittedAt, workType, roleCategory, stressLevel, mentalFatigueLevel, burnoutRiskLevel, psychosomaticSymptomsLevel, hasRequestedContact, true, answers);
    }
}

public sealed record JotformSyncResult(int Received, int Imported, DateTimeOffset SyncedAt);

public sealed class JotformSyncService
{
    private readonly IJotformClient _jotformClient;
    private readonly SubmissionRepository _repository;

    public JotformSyncService(IJotformClient jotformClient, SubmissionRepository repository)
    {
        _jotformClient = jotformClient;
        _repository = repository;
    }

    public async Task<JotformSyncResult> SyncMockSubmissionsAsync(CancellationToken cancellationToken = default)
    {
        var submissions = await _jotformClient.GetSubmissionsAsync(cancellationToken);
        var imported = await _repository.UpsertFromJotformAsync(submissions);
        return new JotformSyncResult(submissions.Count, imported, DateTimeOffset.UtcNow);
    }
}

public sealed class SubmissionRepository
{
    private readonly SqlConnectionFactory _connectionFactory;

    public SubmissionRepository(SqlConnectionFactory connectionFactory)
    {
        _connectionFactory = connectionFactory;
    }

    public async Task<int> UpsertFromJotformAsync(IReadOnlyList<JotformSubmissionDto> submissions)
    {
        var imported = 0;
        await using var connection = _connectionFactory.CreateConnection();
        await connection.OpenAsync();

        foreach (var submission in submissions.Where(item => item.ConsentForStats))
        {
            await using var transaction = (SqlTransaction)await connection.BeginTransactionAsync();
            var submissionDbId = await UpsertSubmissionAsync(connection, transaction, submission);
            await ReplaceAnswersAsync(connection, transaction, submissionDbId, submission);
            await transaction.CommitAsync();
            imported++;
        }

        return imported;
    }

    public async Task<IReadOnlyList<object>> GetRecentAsync(int take)
    {
        var rows = new List<object>();
        await using var connection = _connectionFactory.CreateConnection();
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = """
            SELECT TOP (@take) Id, JotformSubmissionId, JotformFormId, SubmittedAt, WorkType, RoleCategory,
                StressLevel, MentalFatigueLevel, BurnoutRiskLevel, PsychosomaticSymptomsLevel,
                HasRequestedContact, ConsentForStats, ImportedAt
            FROM dbo.FormSubmissions
            ORDER BY SubmittedAt DESC;
            """;
        command.Parameters.AddWithValue("@take", take);

        await using var reader = await command.ExecuteReaderAsync();
        while (await reader.ReadAsync())
        {
            rows.Add(new
            {
                id = reader.GetGuid(0),
                jotformSubmissionId = reader.GetString(1),
                jotformFormId = reader.GetString(2),
                submittedAt = reader.GetDateTime(3),
                workType = reader.GetString(4),
                roleCategory = reader.GetString(5),
                stressLevel = reader.GetByte(6),
                mentalFatigueLevel = reader.GetByte(7),
                burnoutRiskLevel = reader.GetByte(8),
                psychosomaticSymptomsLevel = reader.GetByte(9),
                hasRequestedContact = reader.GetBoolean(10),
                consentForStats = reader.GetBoolean(11),
                importedAt = reader.GetDateTime(12)
            });
        }

        return rows;
    }

    private static async Task<Guid> UpsertSubmissionAsync(SqlConnection connection, SqlTransaction transaction, JotformSubmissionDto submission)
    {
        await using var command = connection.CreateCommand();
        command.Transaction = transaction;
        command.CommandText = """
            DECLARE @changed table (Id uniqueidentifier);
            MERGE dbo.FormSubmissions AS target
            USING (SELECT @JotformSubmissionId AS JotformSubmissionId) AS source
                ON target.JotformSubmissionId = source.JotformSubmissionId
            WHEN MATCHED THEN
                UPDATE SET JotformFormId = @JotformFormId, SubmittedAt = @SubmittedAt, WorkType = @WorkType,
                    RoleCategory = @RoleCategory, StressLevel = @StressLevel, MentalFatigueLevel = @MentalFatigueLevel,
                    BurnoutRiskLevel = @BurnoutRiskLevel, PsychosomaticSymptomsLevel = @PsychosomaticSymptomsLevel,
                    HasRequestedContact = @HasRequestedContact, ConsentForStats = @ConsentForStats,
                    RawJson = @RawJson, ImportedAt = SYSUTCDATETIME()
            WHEN NOT MATCHED THEN
                INSERT (JotformSubmissionId, JotformFormId, SubmittedAt, WorkType, RoleCategory, StressLevel,
                    MentalFatigueLevel, BurnoutRiskLevel, PsychosomaticSymptomsLevel, HasRequestedContact, ConsentForStats, RawJson)
                VALUES (@JotformSubmissionId, @JotformFormId, @SubmittedAt, @WorkType, @RoleCategory, @StressLevel,
                    @MentalFatigueLevel, @BurnoutRiskLevel, @PsychosomaticSymptomsLevel, @HasRequestedContact, @ConsentForStats, @RawJson)
            OUTPUT inserted.Id INTO @changed;
            SELECT TOP 1 Id FROM @changed;
            """;

        command.Parameters.AddWithValue("@JotformSubmissionId", submission.SubmissionId);
        command.Parameters.AddWithValue("@JotformFormId", submission.FormId);
        command.Parameters.AddWithValue("@SubmittedAt", submission.SubmittedAt.UtcDateTime);
        command.Parameters.AddWithValue("@WorkType", submission.WorkType);
        command.Parameters.AddWithValue("@RoleCategory", submission.RoleCategory);
        command.Parameters.AddWithValue("@StressLevel", submission.StressLevel);
        command.Parameters.AddWithValue("@MentalFatigueLevel", submission.MentalFatigueLevel);
        command.Parameters.AddWithValue("@BurnoutRiskLevel", submission.BurnoutRiskLevel);
        command.Parameters.AddWithValue("@PsychosomaticSymptomsLevel", submission.PsychosomaticSymptomsLevel);
        command.Parameters.AddWithValue("@HasRequestedContact", submission.HasRequestedContact);
        command.Parameters.AddWithValue("@ConsentForStats", submission.ConsentForStats);
        command.Parameters.AddWithValue("@RawJson", JsonSerializer.Serialize(submission.Answers));

        var result = await command.ExecuteScalarAsync();
        return result is Guid id ? id : throw new DataException("Unable to upsert submission.");
    }

    private static async Task ReplaceAnswersAsync(SqlConnection connection, SqlTransaction transaction, Guid submissionDbId, JotformSubmissionDto submission)
    {
        await using var deleteCommand = connection.CreateCommand();
        deleteCommand.Transaction = transaction;
        deleteCommand.CommandText = "DELETE FROM dbo.JotformAnswers WHERE SubmissionId = @SubmissionId;";
        deleteCommand.Parameters.AddWithValue("@SubmissionId", submissionDbId);
        await deleteCommand.ExecuteNonQueryAsync();

        foreach (var answer in submission.Answers)
        {
            await using var insertCommand = connection.CreateCommand();
            insertCommand.Transaction = transaction;
            insertCommand.CommandText = """
                INSERT INTO dbo.JotformAnswers (SubmissionId, QuestionKey, QuestionLabel, AnswerValue, AnswerNumeric)
                VALUES (@SubmissionId, @QuestionKey, @QuestionLabel, @AnswerValue, TRY_CONVERT(decimal(8,2), @AnswerValue));
                """;
            insertCommand.Parameters.AddWithValue("@SubmissionId", submissionDbId);
            insertCommand.Parameters.AddWithValue("@QuestionKey", answer.Key);
            insertCommand.Parameters.AddWithValue("@QuestionLabel", answer.Key.Replace("_", " "));
            insertCommand.Parameters.AddWithValue("@AnswerValue", answer.Value);
            await insertCommand.ExecuteNonQueryAsync();
        }
    }
}

public sealed class StatisticsRepository
{
    private readonly SqlConnectionFactory _connectionFactory;

    public StatisticsRepository(SqlConnectionFactory connectionFactory)
    {
        _connectionFactory = connectionFactory;
    }

    public async Task<object> GetPublicDashboardAsync()
    {
        await using var connection = _connectionFactory.CreateConnection();
        await connection.OpenAsync();
        await using var command = connection.CreateCommand();
        command.CommandText = """
            SELECT COUNT(1) AS TotalResponses,
                SUM(CASE WHEN StressLevel >= 7 OR MentalFatigueLevel >= 7 OR BurnoutRiskLevel >= 7 OR PsychosomaticSymptomsLevel >= 6 THEN 1 ELSE 0 END) AS DistressSignals,
                SUM(CASE WHEN BurnoutRiskLevel >= 7 THEN 1 ELSE 0 END) AS BurnoutRisk,
                SUM(CASE WHEN PsychosomaticSymptomsLevel >= 6 THEN 1 ELSE 0 END) AS PsychosomaticSymptoms,
                SUM(CASE WHEN StressLevel <= 4 AND MentalFatigueLevel <= 4 AND BurnoutRiskLevel <= 4 AND PsychosomaticSymptomsLevel <= 4 THEN 1 ELSE 0 END) AS StableWellbeing,
                SUM(CASE WHEN StressLevel BETWEEN 5 AND 6 OR MentalFatigueLevel BETWEEN 5 AND 6 OR BurnoutRiskLevel BETWEEN 5 AND 6 THEN 1 ELSE 0 END) AS ModerateDiscomfort
            FROM dbo.FormSubmissions
            WHERE ConsentForStats = 1;
            """;

        await using var reader = await command.ExecuteReaderAsync();
        if (!await reader.ReadAsync()) return EmptyDashboard();
        var total = reader.GetInt32(0);
        if (total == 0) return EmptyDashboard();

        var distress = reader.GetInt32(1);
        var burnout = reader.GetInt32(2);
        var psychosomatic = reader.GetInt32(3);
        var stable = reader.GetInt32(4);
        var moderate = reader.GetInt32(5);

        return new
        {
            summary = new[]
            {
                new { label = "Risposte raccolte", value = total.ToString(), description = "Risposte sincronizzate dal form mock", icon = "users" },
                new { label = "Segnali di disagio", value = $"{Percent(distress, total)}%", description = "Stress, stanchezza o pressione percepita", icon = "activity" },
                new { label = "Rischio burnout", value = $"{Percent(burnout, total)}%", description = "Indicatori da monitorare nel tempo", icon = "alert" },
                new { label = "Sintomi psicosomatici", value = $"{Percent(psychosomatic, total)}%", description = "Segnali corpo-mente dichiarati", icon = "chart" }
            },
            distribution = new[]
            {
                new { label = "Benessere stabile", value = Percent(stable, total), color = "bg-[#2bb673]" },
                new { label = "Disagio moderato", value = Percent(moderate, total), color = "bg-[#f2c14e]" },
                new { label = "Rischio burnout", value = Percent(burnout, total), color = "bg-[#ef6f6c]" },
                new { label = "Sintomi psicosomatici", value = Percent(psychosomatic, total), color = "bg-[#6c63ff]" }
            },
            highlight = new
            {
                label = "Lettura mock",
                title = $"Su 10 persone, circa {Math.Round(distress * 10m / total, MidpointRounding.AwayFromZero)} dichiarano almeno un segnale di disagio legato al lavoro.",
                description = "La sezione reale potra mostrare l'andamento nel tempo, distinguere i segnali di burnout da quelli psicosomatici e aiutare il progetto a formulare proposte basate sui dati raccolti."
            },
            calculatedAt = DateTimeOffset.UtcNow
        };
    }

    private static object EmptyDashboard() => new
    {
        summary = new[]
        {
            new { label = "Risposte raccolte", value = "0", description = "Nessuna risposta sincronizzata", icon = "users" },
            new { label = "Segnali di disagio", value = "0%", description = "In attesa dei primi dati", icon = "activity" },
            new { label = "Rischio burnout", value = "0%", description = "In attesa dei primi dati", icon = "alert" },
            new { label = "Sintomi psicosomatici", value = "0%", description = "In attesa dei primi dati", icon = "chart" }
        },
        distribution = new[]
        {
            new { label = "Benessere stabile", value = 0, color = "bg-[#2bb673]" },
            new { label = "Disagio moderato", value = 0, color = "bg-[#f2c14e]" },
            new { label = "Rischio burnout", value = 0, color = "bg-[#ef6f6c]" },
            new { label = "Sintomi psicosomatici", value = 0, color = "bg-[#6c63ff]" }
        },
        highlight = new { label = "Lettura mock", title = "Sincronizza il mock Jotform per generare le prime statistiche.", description = "Usa POST /api/admin/sync-jotform-mock per popolare il database con dati dimostrativi." },
        calculatedAt = DateTimeOffset.UtcNow
    };

    private static int Percent(int value, int total) => total == 0 ? 0 : (int)Math.Round(value * 100m / total, MidpointRounding.AwayFromZero);
}
