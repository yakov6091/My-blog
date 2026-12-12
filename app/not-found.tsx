import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-[70vh] flex itmes-center justify-center px-4">
            <div className="max-w-md w-full bg-white border border=slate-200 rounded-xl p-8 text-center shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                    404 Error
                </p>
                <h1 className="mt-2 text-2xl font-bold text-slate-800">
                    Post or Page Not Found 😞
                </h1>
                <p className="mt-2 text-sm text-slate-600">
                    The post you're looking for may have been deleted, had its URL slug changed, or never existed.
                </p>
                <div className="mt-6">
                    <Link href="/"
                        className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                    >
                        ← Back to All Posts
                    </Link>
                </div>
            </div>
        </div>
    );
}