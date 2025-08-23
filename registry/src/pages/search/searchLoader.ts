import type { PackageSummary } from "../../api/packageSummary"
import { searchPackages } from "../../api/queries/searchPackages"

export interface SearchLoaderResult {
    searchResults: PackageSummary[]
}

export async function searchLoader({ request }: { request: Request }) {
    console.log(request)
    const { searchParams } = new URL(request.url)
    const term = searchParams.get('term')

    if (!term) {
        throw new Error('Search term must be provided')
    }

    const results = await searchPackages(term);
    return {
        searchResults: results,
    };
}