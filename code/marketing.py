class FieldHint(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True)

    field: str = Field(min_length=1)
    value: str = Field(min_length=1)
    source_kind: str = Field(min_length=1)
    source_location: str | None = None
    confidence: HintConfidence


class ImportWarning(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True)

    code: WarningCode
    message: str
    sheet: str | None = None
    location: str | None = None


class ProgramItem(BaseModel):
    model_config = ConfigDict(extra="forbid", frozen=True)

    client: str | None = None
    campaign: str | None = None
    scheduled_date: date | None = None
    platform: str | None = None
    account_or_media: str | None = None
    content_type: str | None = None
    keywords_or_description: str | None = None
    existing_url: str | None = None
    source_sheet: str
    source_location: str | None = None
    source_context_locations: list[str] = Field(default_factory=list)
    hints: list[FieldHint] = Field(default_factory=list)
    parser_strategy: str
    import_warnings: list[ImportWarning] = Field(default_factory=list)
