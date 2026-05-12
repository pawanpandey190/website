import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { docsContent as c } from '../lib/pages-content'

export default function DocsLayout({ children }) {
    const location = useLocation()

    return (
        <div className="bg-white min-h-screen">
            <main className="pt-20">
                <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                    {children}
                </motion.div>
            </main>
        </div>
    )
}
