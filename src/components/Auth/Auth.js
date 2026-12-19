import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../../features/authSlice"; 

function Auth() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAuth = async () => {
    const result = await dispatch(loginUser({ email, password })); 
    if (loginUser.fulfilled.match(result)) {                        
      navigate("/");
    }
  };

  return (
    <div className="form">
      <h1>Авторизация</h1>
      <label>Email: </label>
      <input
        placeholder="Почта"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <label>Password: </label>
      <input
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      {error && <p>{error}</p>}
      <button disabled={loading} onClick={handleAuth}>
        {loading ? "Загрузка...." : "Авторизироваться"}
      </button>
    </div>
  );
}
export default Auth;