import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function ProtectedRoute({
    children,
}) {
    const [loading, setLoading] =
        useState(true);

    const [session, setSession] =
        useState(null);

    useEffect(() => {
        async function checkAuth() {
            const {
                data: { session },
            } =
                await supabase.auth.getSession();

            setSession(session);
            setLoading(false);
        }

        checkAuth();
    }, []);

    // loading
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FCF8F3]">
                <p className="text-[#8B8178]">
                    Carregando...
                </p>
            </div>
        );
    }

    // sem login
    if (!session) {
        return <Navigate to="/login" replace />;
    }

    // logado
    return children;
}