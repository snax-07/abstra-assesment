'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Plus, Link as LinkIcon, AlertCircle, Loader2 } from 'lucide-react'

export default function BookmarkForm() {
    const [title, setTitle] = useState('')
    const [url, setUrl] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const supabase = createClient()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        // Basic URL validation
        try {
            new URL(url)
        } catch {
            setError('Please enter a valid URL (e.g., https://example.com)')
            setIsLoading(false)
            return
        }

        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            setError('You must be logged in to add bookmarks')
            setIsLoading(false)
            return
        }

        const { error: insertError } = await supabase
            .from('bookmarks')
            .insert([
                { title, url, user_id: user.id }
            ])

        if (insertError) {
            setError(insertError.message)
        } else {
            setTitle('')
            setUrl('')
        }
        setIsLoading(false)
    }

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-600" />
                Add New Bookmark
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label htmlFor="title" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Title
                        </label>
                        <input
                            id="title"
                            type="text"
                            placeholder="e.g. My Favorite Project"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-hidden transition-all"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="url" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            URL
                        </label>
                        <div className="relative">
                            <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                id="url"
                                type="text"
                                placeholder="https://github.com"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-hidden transition-all"
                                required
                            />
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="flex items-center gap-2 text-red-500 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
                        <AlertCircle className="w-4 h-4" />
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full md:w-auto px-8 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold rounded-xl transition-all shadow-md shadow-indigo-100 dark:shadow-none flex items-center justify-center gap-2"
                >
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                    Add Bookmark
                </button>
            </form>
        </div>
    )
}
