/**
 * Footer Component
 * Displays copyright information for the application
 */
export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="static bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-gray-200 py-6 w-full">
            <div className="container mx-auto px-4">
                <p className="text-sm text-blue-600 text-center font-semibold font-mono">
                    &copy; {currentYear} SOCMACS. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
