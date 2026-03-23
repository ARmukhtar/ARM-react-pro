import { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");

  return (
  <div style={{ textAlign: "center", marginTop: "50px",fontFamily: "Arial"
    }}>
      <h2>Simple Login</h2>
      <input type="text" placeholder="Enter username" value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{padding: "10px",borderRadius: "5px",border: "1px solid #ccc", marginBottom: "20px"
        }}
      />

      <div>
        {username ? (<h3 style={{ color: "green" }}>Welcome, {username}</h3>) : (<h3 style={{ color: "red" }}>Enter username to login</h3>)}
      </div>

    </div>
  );
}

export default Login;