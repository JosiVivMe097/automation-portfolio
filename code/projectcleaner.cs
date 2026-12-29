public sealed class GitInfo
{
    public string Branch { get; init; } = "";
    public string Head { get; init; } = "";
    public bool IsClean { get; init; }
    public string RemoteUrl { get; init; } = "";
    public string Upstream { get; init; } = "";
    public bool IsWorktree { get; init; }
    public bool RemoteHeadMatches { get; init; }
    public string RemoteCheck { get; init; } = "";
    public string StatusText { get; init; } = "";
    public string CommonGitDir { get; init; } = "";
}
