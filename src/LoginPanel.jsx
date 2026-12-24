export function LoginPanel() {
    return (
        <>
        <div id="loginPanel">
            <div id="loginPanelInner">
                Username: <input id="usernameLogin" type="text"></input><br></br>
                Password: <input id="passwordLogin" type="password"></input><br></br>
                <button id="loginButton" >Login</button>
            <br></br>
            <span className="goToRegisterText">Don't have an account yet? <u><span id="goToRegisterButton">Register</span></u></span>
            {/*</div><span class="goToRegisterText">Don't have an account yet? <u><span id="goToRegisterButton" > Register</u></span></span>*/}
			</div >
			<br></br>
			<div id="loginPanelInner">
				<button id="guestLogin" > Login as Guest </button>
				<br></br>
				<span className="goToRegisterText">This option doesn't save your status.</span>
			</div >
        </div>
        </>
    )
}

export default LoginPanel