import React from 'react';

const LoginPage=({onGoogleSignIn,isLoading, authError}) => {
    return(
        <div>
            <h2>Welcome to your App</h2>
            <p>Sign in to continue</p>

            { // display error msg.
                authError && (
                    <div>
                        <p>Error : {authError}</p>
                    </div>
                )
            }
            
            <button onClick={onGoogleSignIn}
            //btn disabled when loading
            disabled={isLoading}>
                Login With Google
                </button>  
        </div>

    );
}

export default LoginPage;