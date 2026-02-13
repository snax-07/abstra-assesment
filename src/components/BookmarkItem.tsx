'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Trash2, ExternalLink, Clock, Loader2 } from 'lucide-react'

interface BookmarkItemProps {
    bookmark: {
        id: string
        title: string
        url: string
        created_at: string
    }
}

export default function BookmarkItem({ bookmark }: BookmarkItemProps) {
    const [isDeleting, setIsDeleting] = useState(false)
    const supabase = createClient()

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this bookmark?')) return

        setIsDeleting(true)
        const { error } = await supabase
            .from('bookmarks')
            .delete()
            .eq('id', bookmark.id)

        if (error) {
            alert('Error deleting bookmark: ' + error.message)
            setIsDeleting(false)
        }
    }

    return (
        <div className="group relative bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 hover:border-indigo-200 dark:hover:border-indigo-900 transition-all duration-300 transform hover:-translate-y-1">
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white truncate pr-8 group-hover:text-indigo-600 transition-colors">
                    {bookmark.title}
                </h3>
                <button
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                >
                    {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                </button>
            </div>

            <div className="flex flex-col gap-3">
                <a
                    href={bookmark.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5 break-all font-medium"
                >
                    <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
                    {bookmark.url}
                </a>

                <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
                    <Clock className="w-3 h-3" />
                    {new Date(bookmark.created_at).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                    })}
                </div>
            </div>
        </div>
    )
}
