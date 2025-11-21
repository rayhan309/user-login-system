import { createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase/Firebase_init";
import { AuthContext } from "../Context/Context";
import { useEffect, useState } from "react";

const AuthProvider = ({children}) => {
    // console.log(children)

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    const createUser = (email, password) => {
       return createUserWithEmailAndPassword(auth, email, password);
    }

    const siginWithEmail = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    }

    // reset password
    const resetPassword = email => {
        return sendPasswordResetEmail(auth, email)
    }

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (user) => {
            setUser(user)
            setLoading(false)
        })

        return () => unSubscribe()
    }, [])

    const authInfo = {
        user,
        createUser,
        siginWithEmail,
        resetPassword,
        loading
    }

    return <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>

};

export default AuthProvider;