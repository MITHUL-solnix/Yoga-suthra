import { useState, createContext, useEffect } from "react";
import { createAuthClient } from "better-auth/react";

export const AuthContext = createContext(null);

const authClient = createAuthClient({
    baseURL: "https://ep-noisy-mode-aeb8gf8j.neonauth.c-2.us-east-2.aws.neon.tech/neondb/auth"
});

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setloading] = useState(true);

    // register part
    const createUser = async (email, password, displayName = "") => {
        setloading(true);
        const name = displayName.trim() || "User";

        try {
            const result = await authClient.signUp.email({
                email,
                password,
                name
            });
            if (result.error) throw new Error(result.error.message || "Registration failed");
            setUser(result.data?.user || null);
            setloading(false);
            return result.data;
        } catch (error) {
            setloading(false);
            throw error;
        }
    }

    // logIn 
    const logIn = async (email, password) => {
        setloading(true);
        try {
            const result = await authClient.signIn.email({
                email,
                password
            });
            if (result.error) throw new Error(result.error.message || "Login failed");
            setUser(result.data?.user || null);
            
            // Check admin status immediately after login if needed
            if (result.data?.user) {
                try {
                    const res = await fetch(`http://localhost:4242/api/users/role?email=${result.data.user.email}`);
                    const data = await res.json();
                    setIsAdmin(data.role === 'admin');
                } catch (e) {
                    setIsAdmin(false);
                }
            }
            
            setloading(false);
            return result.data;
        } catch (error) {
            setloading(false);
            throw error;
        }
    }

    // user manage with observer
    useEffect(() => {
        const fetchUser = async () => {
            const sessionResult = await authClient.getSession();
            if (sessionResult?.data?.user) {
                const neonUser = sessionResult.data.user;
                setUser(neonUser);
                
                try {
                    const res = await fetch(`http://localhost:4242/api/users/role?email=${neonUser.email}`);
                    const dbData = await res.json();
                    setIsAdmin(dbData.role === 'admin');
                } catch (e) {
                    setIsAdmin(false);
                }
            } else {
                setUser(null);
                setIsAdmin(false);
            }
            setloading(false);
        };

        fetchUser();
    }, []);

    // logout 
    const logOut = async () => {
        setloading(true);
        await authClient.signOut();
        setUser(null);
        setIsAdmin(false);
        setloading(false);
    }

    const googleSignIn = async () => {
        setloading(true);
        alert("Google Sign-in is not configured yet with Neon Auth.");
        setloading(false);
        throw new Error("Google Sign-in not configured");
    }

    // Update Profile
    const updateUserProfile = async (name, photo) => {
        alert("Profile update is partially implemented. Updating backend endpoints next.");
        return null;
    }

    // Update Password - same here
    const updateUserPassword = async (newPassword) => {
        alert("Password update requires standard auth endpoints.");
        return null;
    }

    const authInfo = {
        user,
        isAdmin,
        createUser,
        logIn,
        logOut,
        loading,
        googleSignIn,
        updateUserProfile,
        updateUserPassword
    }

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;