export function RegisterPanel() {
    return (
        <div id="registerPanel">
			<div id="registerPanelInner">
				Username: <input id="usernameRegister" type="text"></input><br></br>
				Password: <input id="password1Register" type="password"></input><br></br>
				Password: <input id="password2Register" type="password"></input><br></br>
				Email: <input id="emailRegister" type="text"></input><br></br>
				<button id="registerButton" >Register</button>
				<br></br>
				<span id="goToLoginText">Did you verify your account through email? <u><span id="goToLoginButton" >Login</span></u></span>

			</div>
		</div>
    )
}

export default RegisterPanel