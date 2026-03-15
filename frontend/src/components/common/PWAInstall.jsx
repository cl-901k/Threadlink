import React, { useState, useEffect } from 'react';
import { FaDownload, FaTimes } from 'react-icons/fa';

const PWAInstall = () => {
    const [installPrompt, setInstallPrompt] = useState(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handler = (e) => {
            // Prevent the mini-infobar from appearing on mobile
            e.preventDefault();
            // Stash the event so it can be triggered later.
            setInstallPrompt(e);
            // Show the install button/banner
            setIsVisible(true);
        };

        window.addEventListener('beforeinstallprompt', handler);

        // Check if app is already installed
        if (window.matchMedia('(display-mode: standalone)').matches) {
            setIsVisible(false);
        }

        return () => window.removeEventListener('beforeinstallprompt', handler);
    }, []);

    const handleInstall = async () => {
        if (!installPrompt) return;

        // Show the prompt
        installPrompt.prompt();

        // Wait for the user to respond to the prompt
        const { outcome } = await installPrompt.userChoice;
        
        if (outcome === 'accepted') {
            console.log('User accepted the install prompt');
        } else {
            console.log('User dismissed the install prompt');
        }

        // We've used the prompt, and can't use it again, throw it away
        setInstallPrompt(null);
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-6 right-6 z-[100] animate-bounce-subtle">
            <div className="bg-white rounded-2xl shadow-2xl p-4 flex items-center gap-4 border border-blue-100 max-w-xs sm:max-w-md">
                <div className="bg-blue-600 p-3 rounded-xl text-white">
                    <FaDownload />
                </div>
                <div className="flex-1">
                    <h4 className="font-bold text-gray-900 text-sm">Install Threadlink</h4>
                    <p className="text-xs text-gray-500">Access your wardrobe faster & shop offline.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button 
                        onClick={handleInstall}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors"
                    >
                        Install
                    </button>
                    <button 
                        onClick={() => setIsVisible(false)}
                        className="text-gray-400 hover:text-gray-600 p-1"
                    >
                        <FaTimes />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PWAInstall;
