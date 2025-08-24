import type { PackageDetails } from "../types/packageDetails";


const FEATURED_PACKAGES = [

    'react', 'typescript', 'esbuild', 'vite'
]


export async function getFeaturedPackages() {
    const Promises = FEATURED_PACKAGES.map(async (name) => {
        const res = await fetch(`https://registry.npmjs.org/${name}`)
        return res.json()
    })
    const data = await Promise.all(Promises)

    return data as PackageDetails[]
}