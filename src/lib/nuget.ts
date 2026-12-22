// NuGet's search service, as https://api.nuget.org/v3/index.json lists it (SearchQueryService).
const searchUrl = "https://azuresearch-usnc.nuget.org/query?q=owner:redakas&prerelease=true&take=100";

type SearchResponse = { data: { id: string; totalDownloads: number }[] };

/**
 * Total downloads of each package owned by "redakas" on NuGet, fetched on the server and cached for an
 * hour. Null when NuGet can't be reached, so the page renders without the numbers instead of failing.
 */
export async function getNuGetDownloads(): Promise<Record<string, number> | null> {
    try {
        const response = await fetch(searchUrl, { next: { revalidate: 3600 } });
        if (!response.ok) return null;
        const { data } = (await response.json()) as SearchResponse;
        return Object.fromEntries(data.map((pkg) => [pkg.id, pkg.totalDownloads]));
    } catch {
        return null;
    }
}
