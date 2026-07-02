IF OBJECT_ID('dbo.FormSubmissions', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.FormSubmissions
    (
        Id uniqueidentifier NOT NULL CONSTRAINT DF_FormSubmissions_Id DEFAULT NEWSEQUENTIALID(),
        JotformSubmissionId nvarchar(50) NOT NULL,
        JotformFormId nvarchar(50) NOT NULL,
        SubmittedAt datetime2(0) NOT NULL,
        WorkType nvarchar(50) NOT NULL,
        RoleCategory nvarchar(80) NOT NULL,
        StressLevel tinyint NOT NULL,
        MentalFatigueLevel tinyint NOT NULL,
        BurnoutRiskLevel tinyint NOT NULL,
        PsychosomaticSymptomsLevel tinyint NOT NULL,
        HasRequestedContact bit NOT NULL,
        ConsentForStats bit NOT NULL,
        RawJson nvarchar(max) NOT NULL,
        ImportedAt datetime2(0) NOT NULL CONSTRAINT DF_FormSubmissions_ImportedAt DEFAULT SYSUTCDATETIME(),
        CONSTRAINT PK_FormSubmissions PRIMARY KEY (Id),
        CONSTRAINT UQ_FormSubmissions_JotformSubmissionId UNIQUE (JotformSubmissionId),
        CONSTRAINT CK_FormSubmissions_StressLevel CHECK (StressLevel BETWEEN 0 AND 10),
        CONSTRAINT CK_FormSubmissions_MentalFatigueLevel CHECK (MentalFatigueLevel BETWEEN 0 AND 10),
        CONSTRAINT CK_FormSubmissions_BurnoutRiskLevel CHECK (BurnoutRiskLevel BETWEEN 0 AND 10),
        CONSTRAINT CK_FormSubmissions_PsychosomaticSymptomsLevel CHECK (PsychosomaticSymptomsLevel BETWEEN 0 AND 10)
    );

    CREATE INDEX IX_FormSubmissions_SubmittedAt ON dbo.FormSubmissions (SubmittedAt DESC);
    CREATE INDEX IX_FormSubmissions_JotformFormId ON dbo.FormSubmissions (JotformFormId);
END
GO

IF OBJECT_ID('dbo.JotformAnswers', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.JotformAnswers
    (
        Id bigint IDENTITY(1,1) NOT NULL CONSTRAINT PK_JotformAnswers PRIMARY KEY,
        SubmissionId uniqueidentifier NOT NULL,
        QuestionKey nvarchar(100) NOT NULL,
        QuestionLabel nvarchar(300) NOT NULL,
        AnswerValue nvarchar(max) NOT NULL,
        AnswerNumeric decimal(8,2) NULL,
        CONSTRAINT FK_JotformAnswers_FormSubmissions
            FOREIGN KEY (SubmissionId)
            REFERENCES dbo.FormSubmissions (Id)
            ON DELETE CASCADE
    );

    CREATE INDEX IX_JotformAnswers_SubmissionId ON dbo.JotformAnswers (SubmissionId);
    CREATE INDEX IX_JotformAnswers_QuestionKey ON dbo.JotformAnswers (QuestionKey);
END
GO

IF OBJECT_ID('dbo.StatSnapshots', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.StatSnapshots
    (
        Id bigint IDENTITY(1,1) NOT NULL CONSTRAINT PK_StatSnapshots PRIMARY KEY,
        SnapshotKey nvarchar(100) NOT NULL,
        PayloadJson nvarchar(max) NOT NULL,
        CalculatedAt datetime2(0) NOT NULL CONSTRAINT DF_StatSnapshots_CalculatedAt DEFAULT SYSUTCDATETIME()
    );

    CREATE INDEX IX_StatSnapshots_SnapshotKey_CalculatedAt ON dbo.StatSnapshots (SnapshotKey, CalculatedAt DESC);
END
GO
