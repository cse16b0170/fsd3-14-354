const Login19 = () => {
    const handleLogin = (formData)=>{
      const username = formData.get("Username");
      const password = formData.get("Password");
      console.log(username, password);  
    };
   
  return (
    <div>
        <form action={handleLogin}>
        <h2>Login Form by React19</h2>
        <input type="text" name="Username"  placeholder="Enter username" />
        <input type="password" name="Password"  placeholder="Enter password" />
        <button>Login</button>
        </form>
    </div>
  )
}

export default Login19;
