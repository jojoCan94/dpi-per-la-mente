# DPI per la mente - Backend

Backend ASP.NET Core per sincronizzare submissions Jotform, salvarle su SQL Server e pubblicare statistiche aggregate per il sito.

Per ora Jotform e' mockato: l'endpoint di sync attraversa comunque un client Jotform astratto, cosi in seguito basta sostituire il mock con il client reale Jotform.

## Stack

- ASP.NET Core Web API (`net8.0`)
- SQL Server Developer, gestibile da SQL Server Management Studio 22
- Accesso DB via `Microsoft.Data.SqlClient`
- SQL schema esplicito in `backend/sql/001_create_schema.sql`

## Avvio locale

```powershell
cd backend\Dpi.Api
dotnet restore
dotnet run
```

L'API parte su `http://localhost:5088`.

Alla partenza crea automaticamente il database `DpiPerLaMente` se non esiste e applica lo schema SQL.

## Endpoint utili

- `GET http://localhost:5088/health`
- `POST http://localhost:5088/api/admin/sync-jotform-mock`
- `GET http://localhost:5088/api/admin/submissions?take=10`
- `GET http://localhost:5088/api/stats/public-dashboard`

## Tabelle

### dbo.FormSubmissions

| Colonna | Tipo SQL | Note |
| --- | --- | --- |
| Id | uniqueidentifier | PK, `NEWSEQUENTIALID()` |
| JotformSubmissionId | nvarchar(50) | ID submission Jotform, unique |
| JotformFormId | nvarchar(50) | ID form Jotform |
| SubmittedAt | datetime2(0) | Data invio form |
| WorkType | nvarchar(50) | Dipendente, Partita IVA, ecc. |
| RoleCategory | nvarchar(80) | Categoria ruolo |
| StressLevel | tinyint | Scala 0-10 |
| MentalFatigueLevel | tinyint | Scala 0-10 |
| BurnoutRiskLevel | tinyint | Scala 0-10 |
| PsychosomaticSymptomsLevel | tinyint | Scala 0-10 |
| HasRequestedContact | bit | Richiesta contatto |
| ConsentForStats | bit | Consenso uso statistico |
| RawJson | nvarchar(max) | Payload mock/Jotform serializzato |
| ImportedAt | datetime2(0) | Data import |

### dbo.JotformAnswers

| Colonna | Tipo SQL | Note |
| --- | --- | --- |
| Id | bigint identity | PK |
| SubmissionId | uniqueidentifier | FK verso `FormSubmissions` |
| QuestionKey | nvarchar(100) | Chiave tecnica |
| QuestionLabel | nvarchar(300) | Label leggibile |
| AnswerValue | nvarchar(max) | Valore testuale |
| AnswerNumeric | decimal(8,2) | Valore numerico quando convertibile |

### dbo.StatSnapshots

| Colonna | Tipo SQL | Note |
| --- | --- | --- |
| Id | bigint identity | PK |
| SnapshotKey | nvarchar(100) | Nome snapshot |
| PayloadJson | nvarchar(max) | JSON aggregato |
| CalculatedAt | datetime2(0) | Data calcolo |
